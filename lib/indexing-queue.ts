import { createHash } from 'crypto'

/** What we know about a page that is in the sitemap. Times are ISO strings. */
export interface IndexedPage {
  url: string
  content_hash: string | null // null: not opened yet
  changed_at: string
  sent_at: string | null
  refused_at: string | null
}

const time = (iso: string | null) => (iso ? new Date(iso).getTime() : 0)
const isPost = (url: string) => /\/(blog|insights)\/[^/]+\/?$/.test(url)

/**
 * Standing order: pages changed since Google last refused one, then the pages it
 * refused because the daily quota was used up, then the rest. Newest change first,
 * and posts before other pages changed on the same day. Pages already sent since
 * their last change are left out.
 */
export function indexingQueue(pages: IndexedPage[]): string[] {
  const lastRefusal = Math.max(0, ...pages.map((p) => time(p.refused_at)))
  const rank = (p: IndexedPage) => {
    if (p.refused_at) return time(p.changed_at) > time(p.refused_at) ? 0 : 1
    return time(p.changed_at) > lastRefusal ? 0 : 2
  }
  const day = (p: IndexedPage) => Math.floor(time(p.changed_at) / 86_400_000)
  return pages
    .filter((p) => !p.sent_at || time(p.changed_at) > time(p.sent_at))
    .sort((a, b) =>
      rank(a) - rank(b) ||
      day(b) - day(a) ||
      Number(isPost(b.url)) - Number(isPost(a.url)) ||
      time(b.changed_at) - time(a.changed_at))
    .map((p) => p.url)
}

/** Fingerprint of the page's own text: no menus, code, or links to other pages. */
export function contentHash(html: string): string {
  const main = html.match(/<main[\s>][\s\S]*<\/main>/i)?.[0] ?? html
  const head = html.match(/<title>[\s\S]*?<\/title>/i)?.[0] ?? ''
  const text = (head + main)
    .replace(/<(script|style|nav|header|footer|svg|a)[\s>][\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return createHash('sha256').update(text).digest('hex').slice(0, 32)
}

/** Opens a page as a visitor would. Gives its fingerprint, or why it should not be sent. */
export async function checkPage(url: string): Promise<{ hash: string } | { problem: string }> {
  let problem = ''
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt) await new Promise((r) => setTimeout(r, 2000))
    try {
      const res = await fetch(url, {
        redirect: 'manual',
        cache: 'no-store',
        signal: AbortSignal.timeout(20_000),
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; IndexCheck/1.0)' },
      })
      const html = await res.text()
      if (res.status !== 200) {
        problem = `status ${res.status}`
        if (res.status < 500 && res.status !== 429) break
        continue
      }
      const robots = (html.match(/<meta[^>]+name=["'](?:robots|googlebot)["'][^>]*>/gi) ?? []).join(' ')
      if (/noindex/i.test(`${res.headers.get('x-robots-tag') ?? ''} ${robots}`)) return { problem: 'noindex' }
      return { hash: contentHash(html) }
    } catch (err) {
      problem = `no answer (${err instanceof Error ? err.name : 'error'})`
    }
  }
  return { problem }
}

/** Runs `job` over all items, at most `size` at a time, and keeps their order. */
export async function inParallel<T, R>(items: T[], size: number, job: (item: T) => Promise<R>): Promise<R[]> {
  const results = new Array<R>(items.length)
  let next = 0
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, async () => {
    while (next < items.length) {
      const i = next++
      results[i] = await job(items[i])
    }
  }))
  return results
}
