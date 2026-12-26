import { after, NextRequest, NextResponse } from 'next/server'
import { notifyUrls } from '@/lib/google-indexing'
import { checkPage, indexingQueue, inParallel, type IndexedPage } from '@/lib/indexing-queue'
import { createAdminClient } from '@/lib/supabase/admin'
import getSitemap from '@/app/sitemap'

// Daily job: tells Google about new and changed pages.
//  1. Opens every sitemap page. Pages that are not live or are closed to Google are never sent.
//  2. Compares each page's text with the last run (indexing_pages) to see what changed.
//  3. Sends the newest changes first, then pages refused for quota, then the rest.
// It answers at once and works in the background, because the checks can take longer
// than the 100 seconds Cloudflare allows. The result is in Admin > History.
//   ?list=1       shows the order from the last run without checking or sending anything
//   ?urls=a,b     sends just these pages

// Google allows 200 a day per Google Cloud project, reset at midnight Pacific time.
const DAILY_LIMIT = 200
const PAGES_AT_ONCE = 6

type Db = ReturnType<typeof createAdminClient>
interface Problem { url: string; error?: string }

let running = false

export async function GET(req: NextRequest) {
  const cronSecret = process.env.CRON_SECRET
  const valid = cronSecret && (
    req.headers.get('authorization') === `Bearer ${cronSecret}` ||
    req.nextUrl.searchParams.get('secret') === cronSecret
  )
  if (!valid) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const db = createAdminClient()

  if (req.nextUrl.searchParams.has('list')) {
    try {
      const known = new Map((await loadPages(db)).map((p) => [p.url, p]))
      const queue = indexingQueue(getSitemap().flatMap((e) => known.get(e.url) ?? []))
      return NextResponse.json({ waiting: queue.length, next: queue.slice(0, DAILY_LIMIT) })
    } catch (err) {
      return NextResponse.json({ error: String(err) }, { status: 500 })
    }
  }

  if (running) return NextResponse.json({ error: 'Already running' }, { status: 409 })
  running = true
  const only = req.nextUrl.searchParams.get('urls')?.split(',').map((u) => u.trim()).filter(Boolean)
  after(async () => {
    const start = Date.now()
    try {
      await run(db, start, only)
    } catch (err) {
      console.error('[cron/index-urls]', err)
      await logCron(db, { submitted: 0, total: 0, errors: [{ url: '', error: String(err) }], failed: 1, start })
    } finally {
      running = false
    }
  })
  return NextResponse.json({ started: true, result: 'see Admin > History' }, { status: 202 })
}

async function run(db: Db, start: number, only?: string[]) {
  const known = new Map((await loadPages(db)).map((p) => [p.url, p]))
  const sitemap = new Map(getSitemap().map((e) => [e.url, e.lastModified]))
  const urls = only?.length ? [...new Set(only)] : [...sitemap.keys()]
  const now = new Date().toISOString()
  // On the first run every page is new to us, so the dates in the sitemap decide the order.
  const firstRun = known.size < sitemap.size / 2

  const checks = await inParallel(urls, PAGES_AT_ONCE, checkPage)
  const problems: Problem[] = []
  const live: IndexedPage[] = []
  const changed: IndexedPage[] = []
  urls.forEach((url, i) => {
    const check = checks[i]
    if ('problem' in check) {
      problems.push({ url, error: `not sent, not live: ${check.problem}` })
      return
    }
    const old = known.get(url)
    if (old?.content_hash === check.hash) { live.push(old); return }
    const stated = sitemap.get(url)
    const page: IndexedPage = {
      url,
      content_hash: check.hash,
      changed_at: firstRun && stated && new Date(stated).toISOString() < now ? new Date(stated).toISOString() : now,
      sent_at: old?.sent_at ?? null,
      refused_at: old?.refused_at ?? null,
    }
    live.push(page)
    changed.push(page)
  })
  await savePages(db, changed)

  const queue = only?.length ? live.map((p) => p.url) : indexingQueue(live)
  const results = await notifyUrls(queue.slice(0, DAILY_LIMIT))

  const byUrl = new Map(live.map((p) => [p.url, p]))
  const done = new Date().toISOString()
  await savePages(db, results.flatMap((r): IndexedPage[] => {
    const page = byUrl.get(r.url)!
    if (r.ok) return [{ ...page, sent_at: done, refused_at: null }]
    return r.quota ? [{ ...page, refused_at: done }] : []
  }))

  const sent = results.filter((r) => r.ok).length
  const refused = results.filter((r) => r.quota).length
  const failures = results.filter((r) => !r.ok && !r.quota)
  if (refused) problems.unshift({ url: '', error: `daily quota used up: ${refused} pages go first next time` })
  problems.unshift(...failures.map(({ url, error }) => ({ url, error })))
  console.log(`[cron/index-urls] sent=${sent} refused=${refused} failed=${failures.length} waiting=${queue.length - sent}`)
  await logCron(db, { submitted: sent, total: queue.length, failed: results.length - sent, errors: problems, start })
}

async function loadPages(db: Db): Promise<IndexedPage[]> {
  const pages: IndexedPage[] = []
  for (let from = 0; ; from += 1000) {
    const { data, error } = await db.from('indexing_pages')
      .select('url, content_hash, changed_at, sent_at, refused_at').order('url').range(from, from + 999)
    if (error) throw new Error(`indexing_pages: ${error.message}`)
    pages.push(...(data as IndexedPage[]))
    if (data.length < 1000) return pages
  }
}

async function savePages(db: Db, pages: IndexedPage[]) {
  if (!pages.length) return
  const { error } = await db.from('indexing_pages').upsert(pages)
  if (error) throw new Error(`indexing_pages: ${error.message}`)
}

async function logCron(db: Db, run: { submitted: number; total: number; failed: number; errors: Problem[]; start: number }) {
  const { error } = await db.from('cron_logs').insert({
    job: 'index-urls',
    submitted: run.submitted,
    total: run.total,
    failed: run.failed,
    errors: run.errors.length ? run.errors : null,
    duration_ms: Date.now() - run.start,
    is_sunday: new Date().getDay() === 0,
  })
  if (error) console.error('[cron/index-urls] failed to write log', error.message)
}
