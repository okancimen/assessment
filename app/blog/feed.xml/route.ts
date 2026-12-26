import { LIVE_BLOG_POSTS } from '@/app/blog/posts'

const BASE = 'https://eduentry.com'
const FEED_URL = `${BASE}/blog/feed.xml`
const LAST_BUILD = new Date().toUTCString()

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const posts = [...LIVE_BLOG_POSTS]
    .sort((a, b) => {
      const da = a.dateModified ?? a.date
      const db = b.dateModified ?? b.date
      return db.localeCompare(da)
    })
    .slice(0, 50)

  const items = posts
    .map(p => {
      const url = `${BASE}/blog/${p.slug}`
      const pubDate = new Date(`${p.dateModified ?? p.date}T00:00:00Z`).toUTCString()
      const categories = p.tags.map(t => `    <category>${escapeXml(t)}</category>`).join('\n')
      return `  <item>
    <title>${escapeXml(p.title)}</title>
    <link>${url}</link>
    <guid isPermaLink="true">${url}</guid>
    <description>${escapeXml(p.description)}</description>
    <pubDate>${pubDate}</pubDate>
${categories}
  </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Eduentry Blog — Academic Assessment &amp; Education Guides</title>
    <link>${BASE}/blog</link>
    <description>Research-backed guides on academic assessment, 11+ preparation, gifted programmes, MAP/CAT4/CogAT scores, internship readiness, and child development for parents and educators.</description>
    <language>en-GB</language>
    <lastBuildDate>${LAST_BUILD}</lastBuildDate>
    <atom:link href="${FEED_URL}" rel="self" type="application/rss+xml"/>
    <managingEditor>okan@cimen.net (Eduentry)</managingEditor>
    <webMaster>okan@cimen.net (Eduentry)</webMaster>
    <image>
      <url>${BASE}/logo.png</url>
      <title>Eduentry</title>
      <link>${BASE}</link>
    </image>
${items}
  </channel>
</rss>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
