export const dynamic = 'force-static'

// Pages that redirect to eduentry.com stay crawlable so search engines can see the redirect.
const BODY = `# All crawlers, including AI search and assistant crawlers, follow the same rules.
User-agent: *
Allow: /api/mcp
Disallow: /admin/
Disallow: /dashboard
Disallow: /assessment/
Disallow: /auth/
Disallow: /api/
Disallow: /*?*_rsc=

Sitemap: https://eduentry.ai/sitemap.xml
`

export function GET() {
  return new Response(BODY, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      // Cloudflare stores this file. Without a limit Next.js allows a year, so changes never show.
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
