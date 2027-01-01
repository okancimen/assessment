// Job for all our sites, a few times a day: tells Google, Bing and Yandex about new and changed pages.
// Runs from .github/workflows/indexing.yml. Needs Node 22.18 or later.
//
//   node scripts/indexing/run.mjs <state.json> [--dry-run] [--limit=50]
//
//  1. Reads every site's sitemap and opens every page. Pages that are not live are never sent.
//  2. Compares each page's text with the last run to see what changed.
//  3. Google: one queue for all sites. Newest changes first, then pages refused for quota,
//     then the rest. The daily quota is shared by all sites.
//  4. Bing and Yandex (IndexNow): every page changed since they were last told.
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs'
import { notifyUrl, QuotaError, getAccessToken } from '../../lib/google-indexing.ts'
import { checkPage, indexingQueue, inParallel } from '../../lib/indexing-queue.ts'

const DAILY_LIMIT = 200
const PAGES_AT_ONCE = 4
const RETRY_MINUTES = [3, 7] // waits before reading a sitemap again; the workflow stops after 30 minutes
const INDEXNOW = 'https://api.indexnow.org/indexnow' // passes the pages on to Bing, Yandex and others

const args = process.argv.slice(2)
const stateFile = args.find((a) => !a.startsWith('--'))
const dryRun = args.includes('--dry-run')
const limitArg = args.find((a) => a.startsWith('--limit='))?.slice(8) || String(DAILY_LIMIT)
if (!stateFile || !/^[1-9]\d*$/.test(limitArg)) {
  console.error('Usage: run.mjs <state.json> [--dry-run] [--limit=50]')
  process.exit(2)
}
const limit = Math.min(Number(limitArg), DAILY_LIMIT)

const sites = JSON.parse(readFileSync(new URL('./sites.json', import.meta.url), 'utf8'))
/** url -> { hash, changed, sent, refused, indexnow }: fingerprint and ISO times */
const state = JSON.parse(readFileSync(stateFile, 'utf8'))
const now = new Date().toISOString()
const summary = []
const alarms = [] // things a person has to fix; they make the run fail, so GitHub sends an email

const siteOf = (url) => sites.find((s) => url === s.site || url.startsWith(`${s.site}/`))

async function get(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000), headers: { 'User-Agent': 'Mozilla/5.0 (compatible; IndexCheck/1.0)' } })
  if (!res.ok) throw new Error(`${url}: status ${res.status}`)
  return res.text()
}

/** Every page in a sitemap, or in the sitemaps it points to: url -> date it states, if any. */
async function readSitemap(url) {
  const xml = await get(url)
  if (!/<(urlset|sitemapindex)[\s>]/.test(xml)) {
    // Our web host's bot protection can answer "OK" with a page of its own.
    const text = xml.replace(/<(script|style)[\s>][\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
    throw new Error(`${url} answered with something else, probably bot protection: "${text.slice(0, 150)}"`)
  }
  const pages = new Map()
  for (const [, tag, body] of xml.matchAll(/<(url|sitemap)>([\s\S]*?)<\/\1>/g)) {
    const loc = body.match(/<loc>\s*([^<]+?)\s*<\/loc>/)?.[1].replaceAll('&amp;', '&')
    if (!loc) continue
    if (tag === 'sitemap') for (const [u, d] of await readSitemap(loc)) pages.set(u, d)
    else pages.set(loc, body.match(/<lastmod>\s*([^<]+?)\s*<\/lastmod>/)?.[1])
  }
  return pages
}

/** Our web host's bot protection sometimes blocks us for a short while, so wait and try again. */
async function readSitemapPatiently(site) {
  for (let attempt = 0; ; attempt++) {
    try {
      const pages = await readSitemap(`${site}/sitemap.xml`)
      if (!pages.size) throw new Error('the sitemap is empty')
      if (attempt) summary.push(`- ${site}: the sitemap opened on try ${attempt + 1}`)
      return pages
    } catch (err) {
      const minutes = RETRY_MINUTES[attempt]
      if (!minutes) throw err
      console.log(`${site}: could not read the sitemap (${err.message}). Trying again in ${minutes} minutes.`)
      await new Promise((r) => setTimeout(r, minutes * 60_000))
    }
  }
}

async function checkSite({ site }) {
  let pages
  try {
    pages = await readSitemapPatiently(site)
  } catch (err) {
    alarms.push(`${site}: could not read the sitemap after ${RETRY_MINUTES.length + 1} tries (${err.message}). Skipped this time.`)
    return []
  }
  const urls = [...pages.keys()].filter((u) => siteOf(u)?.site === site)
  const firstRun = !urls.some((u) => state[u])
  const checks = await inParallel(urls, PAGES_AT_ONCE, checkPage)
  const problems = urls.flatMap((url, i) => ('problem' in checks[i] ? [`${url} (${checks[i].problem})`] : []))
  if (problems.length > urls.length / 2) {
    alarms.push(`${site}: ${problems.length} of ${urls.length} pages did not open, for example ${problems[0]}. Skipped today.`)
    return []
  }
  const live = urls.filter((url, i) => {
    if ('problem' in checks[i]) return false
    const { hash } = checks[i]
    const old = state[url]
    if (!old) {
      // On a site's first run every page is new to us, so the date in the sitemap decides.
      const stated = firstRun && pages.get(url) ? new Date(pages.get(url)) : null
      const changed = stated && stated.toISOString() < now ? stated.toISOString() : now
      state[url] = { hash, changed, sent: null, refused: null, indexnow: null }
    } else if (old.hash !== hash) {
      // No fingerprint yet: the page comes from the old records, which know when it changed.
      if (old.hash) old.changed = now
      old.hash = hash
    }
    return true
  })
  const changed = live.filter((u) => state[u].changed === now).length
  summary.push(`- ${site}: ${live.length} pages live, ${changed} new or changed today${problems.length ? `, not live: ${problems.slice(0, 5).join(', ')}${problems.length > 5 ? ` and ${problems.length - 5} more` : ''}` : ''}`)
  return live
}

async function tellGoogle(live) {
  const waiting = indexingQueue(live.map((url) => ({
    url, content_hash: state[url].hash, changed_at: state[url].changed, sent_at: state[url].sent, refused_at: state[url].refused,
  })))
  if (dryRun) {
    summary.push(`- Google: ${waiting.length} waiting. Next:`, ...waiting.slice(0, limit).map((u, i) => `  ${i + 1}. ${u}`))
    return
  }
  const token = waiting.length ? await getAccessToken() : ''
  const closed = new Set() // sites where the service account is not an owner
  let sent = 0, refused = 0, quotaUsedUp = false
  const failed = []
  for (const url of waiting) {
    if (sent + refused + failed.length >= limit) break
    const { site } = siteOf(url)
    if (closed.has(site)) continue
    if (quotaUsedUp) { state[url].refused = now; refused++; continue }
    try {
      await notifyUrl(url, 'URL_UPDATED', token)
      Object.assign(state[url], { sent: new Date().toISOString(), refused: null })
      sent++
    } catch (err) {
      if (err instanceof QuotaError) { quotaUsedUp = true; state[url].refused = now; refused++ }
      else if (/API 403/.test(err.message)) {
        closed.add(site)
        alarms.push(`${site}: Google says the service account is not an owner. Add it in Search Console > Settings > Users and permissions.`)
      } else failed.push(`${url}: ${err.message.slice(0, 200)}`)
    }
  }
  summary.push(`- Google: ${sent} sent, ${refused} refused (quota, they go first next time), ${failed.length} failed, ${waiting.length - sent} still waiting`)
  if (failed.length) alarms.push(`Google did not accept ${failed.length} pages, for example ${failed[0]}`)
}

async function tellIndexNow({ site, indexNowKey: key }, live) {
  const urls = live.filter((u) => !state[u].indexnow || state[u].changed > state[u].indexnow)
  if (!urls.length) return
  if (dryRun) { summary.push(`- Bing and Yandex: ${urls.length} pages of ${site} waiting`); return }
  try {
    const keyFile = `${site}/${key}.txt`
    const found = await get(keyFile).catch((err) => err.message)
    if (found.trim() !== key) throw new Error(`the key file ${keyFile} is missing`)
    const res = await fetch(INDEXNOW, {
      method: 'POST',
      signal: AbortSignal.timeout(30_000),
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(site).host, key, keyLocation: keyFile, urlList: urls }),
    })
    if (!res.ok) throw new Error(`status ${res.status} ${(await res.text()).slice(0, 200)}`)
    for (const u of urls) state[u].indexnow = now
    summary.push(`- Bing and Yandex: ${urls.length} pages of ${site} sent`)
  } catch (err) {
    alarms.push(`Bing and Yandex, ${site}: ${err.message}`)
  }
}

try {
  const live = await Promise.all(sites.map(checkSite))
  try {
    await tellGoogle(live.flat())
  } catch (err) {
    alarms.push(`Google: ${err.message}`)
  }
  for (const [i, site] of sites.entries()) await tellIndexNow(site, live[i])
} finally {
  // Written even when something above failed, so no page is sent twice.
  if (!dryRun) writeFileSync(stateFile, JSON.stringify(state, Object.keys(state).sort().concat('hash', 'changed', 'sent', 'refused', 'indexnow'), 1) + '\n')
}

const report = [`## Indexing${dryRun ? ' (dry run, nothing was sent)' : ''}`, ...summary, ...(alarms.length ? ['', '### Needs attention', ...alarms.map((a) => `- ${a}`)] : [])].join('\n')
console.log(report)
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report + '\n')
if (alarms.length) process.exitCode = 1
