// Finds pages whose text changed but whose date in the sitemap did not.
// Runs from .github/workflows/page-dates.yml on every push that touches pages.
//
//   node scripts/page-dates.mjs save <port> <out.json>              saves the text and date of every page of a running site
//   node scripts/page-dates.mjs compare <old.json> <new.json> <day>  <day>: when the new version was committed, YYYY-MM-DD
//
// Dates come from `dateModified` in app/blog/posts*.ts and from app/sitemap.ts.
import { readFileSync, writeFileSync, appendFileSync } from 'node:fs'
import { request } from 'node:http'

const SITE = 'https://eduentry.com'
const MIN_WORDS = 40 // smaller edits do not need a new date
const MIN_CHARS_ZH = 60 // Chinese is counted in characters
const PAGES_AT_ONCE = 6

const wordsOf = (s) => s.toLowerCase().match(/[\u4e00-\u9fff]|[\p{L}\p{N}_]+/gu) ?? []
const localeOf = (path) => path.match(/^\/(es|tr|fr|ar|ru|zh)(\/|$)/)?.[1] ?? 'en'

function open(port, path) {
  return new Promise((resolve, reject) => {
    // The app picks the site by its host name.
    const headers = { Host: 'eduentry.com', 'X-Forwarded-Host': 'eduentry.com', 'X-Forwarded-Proto': 'https' }
    const req = request({ host: '127.0.0.1', port, path, headers, timeout: 60_000 }, (res) => {
      let body = ''
      res.setEncoding('utf8').on('data', (d) => (body += d)).on('end', () => resolve({ status: res.statusCode, body })).on('error', reject)
    })
    req.on('timeout', () => req.destroy(new Error(`${path}: no answer`))).on('error', reject).end()
  })
}

/** The page's own text, one entry per paragraph, heading or list item. */
function textBlocks(html) {
  return (html.match(/<main[\s>][\s\S]*<\/main>/i)?.[0] ?? html)
    .replace(/<(script|style|nav|header|footer|svg)[\s>][\s\S]*?<\/\1>/gi, ' ')
    .replace(/<time[\s>][\s\S]*?<\/time>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<h2[^>]*>[^<]*<\/h2>\s*<p class="text-indigo-100[^>]*>[^<]*<\/p>\s*<a[\s>][\s\S]*?<\/a>/gi, ' ') // the box that invites to the free test
    .replace(/<\/?(p|div|li|ul|ol|h\d|td|th|tr|table|section|article|aside|details|summary|br|button|label|figure|blockquote|dt|dd|dl|main)\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&')
    .split('\n').map((line) => line.replace(/\s+/g, ' ').trim()).filter(Boolean)
}

async function save(port, out) {
  const sitemap = (await open(port, '/sitemap.xml')).body
  const dates = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, x]) => [
    x.match(/<loc>(.*?)<\/loc>/)[1].slice(SITE.length) || '/',
    x.match(/<lastmod>(.*?)<\/lastmod>/)?.[1].slice(0, 10) ?? '',
  ])
  if (!dates.length) throw new Error('the sitemap is empty')
  const pages = {}
  const queue = [...dates]
  await Promise.all(Array.from({ length: PAGES_AT_ONCE }, async () => {
    for (let next; (next = queue.shift()); ) {
      const [path, date] = next
      const { status, body } = await open(port, path)
      pages[path] = { status, date, blocks: status === 200 ? textBlocks(body) : [] }
    }
  }))
  writeFileSync(out, JSON.stringify(pages))
  const failed = Object.keys(pages).filter((p) => pages[p].status !== 200)
  console.log(`${dates.length} pages saved, ${failed.length} did not open${failed.length ? `: ${failed.slice(0, 5).join(', ')}` : ''}`)
}

/** In how many pages of a language each block appears: shared boxes and links to other posts are not the page's own text. */
function pagesPerBlock(pages) {
  const count = new Map()
  for (const [path, { blocks }] of Object.entries(pages))
    for (const b of new Set(blocks)) { const k = `${localeOf(path)} ${b}`; count.set(k, (count.get(k) ?? 0) + 1) }
  return (path, block) => count.get(`${localeOf(path)} ${block}`)
}

/** Cards of related posts repeat what the blog list says, and the citation repeats the title and the year. */
function dropCardsAndCitations(pages) {
  const isList = (path) => path.endsWith('/blog')
  const lists = new Map(Object.entries(pages).filter(([path]) => isList(path)).map(([path, p]) => [localeOf(path), new Set(p.blocks)]))
  for (const [path, page] of Object.entries(pages))
    if (!isList(path)) page.blocks = page.blocks.filter((b) => !lists.get(localeOf(path))?.has(b) && !/Eduentry\. ?https?:\/\//.test(b))
}

/** Words that differ between two texts: the longer side of what is left outside their longest common part. */
function changedWords(a, b) {
  while (a.length && b.length && a[0] === b[0]) { a = a.slice(1); b = b.slice(1) }
  while (a.length && b.length && a.at(-1) === b.at(-1)) { a = a.slice(0, -1); b = b.slice(0, -1) }
  let row = new Uint32Array(b.length + 1)
  for (const word of a) {
    const next = new Uint32Array(b.length + 1)
    for (let j = 1; j <= b.length; j++) next[j] = word === b[j - 1] ? row[j - 1] + 1 : Math.max(row[j], next[j - 1])
    row = next
  }
  return Math.max(a.length, b.length) - row[b.length]
}

export function compare(before, after, day) {
  for (const pages of [before, after]) dropCardsAndCitations(pages)
  const sharedBefore = pagesPerBlock(before), sharedAfter = pagesPerBlock(after)
  const changed = []
  for (const [path, page] of Object.entries(after)) {
    const old = before[path]
    if (!old?.blocks.length || !page.blocks.length) continue // new page, or one that did not open
    const was = new Set(old.blocks), is = new Set(page.blocks)
    const removed = old.blocks.filter((b) => !is.has(b) && sharedBefore(path, b) <= 2).flatMap(wordsOf)
    const added = page.blocks.filter((b) => !was.has(b) && sharedAfter(path, b) <= 2).flatMap(wordsOf)
    const words = changedWords(removed, added)
    if (words < (localeOf(path) === 'zh' ? MIN_CHARS_ZH : MIN_WORDS)) continue
    changed.push({ path, words, date: page.date, ok: page.date > old.date || page.date >= day })
  }
  return changed
}

const [command, ...args] = process.argv.slice(2)
if (command === 'save' && args.length === 2) await save(Number(args[0]), args[1])
else if (command === 'compare' && /^\d{4}-\d\d-\d\d$/.test(args[2] ?? '')) {
  const [before, after] = args.slice(0, 2).map((f) => JSON.parse(readFileSync(f, 'utf8')))
  const changed = compare(before, after, args[2])
  const late = changed.filter((p) => !p.ok)
  const report = [
    '## Sitemap dates',
    `${changed.length} pages changed by ${MIN_WORDS} words or more. ${late.length} of them still have their old date.`,
    ...(late.length ? ['', 'Set today\'s date for these, in `dateModified` (app/blog/posts*.ts) or in app/sitemap.ts:', ...late.map((p) => `- ${p.path}: ${p.words} words changed, date is ${p.date}`)] : []),
  ].join('\n')
  console.log(report)
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report + '\n')
  if (late.length) process.exitCode = 1
} else {
  console.error('Usage: page-dates.mjs save <port> <out.json> | compare <old.json> <new.json> <YYYY-MM-DD>')
  process.exitCode = 2
}
