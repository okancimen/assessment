import { LIVE_BLOG_POSTS } from '@/app/blog/posts'

const BASE = 'https://eduentry.com'

export async function GET() {
  const posts = [...LIVE_BLOG_POSTS]
    .sort((a, b) => {
      const da = a.dateModified ?? a.date
      const db = b.dateModified ?? b.date
      return db.localeCompare(da)
    })
    .slice(0, 50)

  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: 'Eduentry Blog — Academic Assessment & Education Guides',
    home_page_url: `${BASE}/blog`,
    feed_url: `${BASE}/blog/feed.json`,
    description: 'Research-backed guides on academic assessment, 11+ preparation, gifted programmes, MAP/CAT4/CogAT scores, internship readiness, and child development for parents and educators.',
    language: 'en-GB',
    favicon: `${BASE}/favicon.ico`,
    authors: [{ name: 'Eduentry', url: BASE }],
    items: posts.map(p => ({
      id: `${BASE}/blog/${p.slug}`,
      url: `${BASE}/blog/${p.slug}`,
      title: p.title,
      summary: p.description,
      content_text: p.tldr ?? p.description,
      date_published: `${p.date}T00:00:00Z`,
      date_modified: `${p.dateModified ?? p.date}T00:00:00Z`,
      tags: p.tags,
    })),
  }

  return new Response(JSON.stringify(feed, null, 2), {
    headers: {
      'Content-Type': 'application/feed+json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
