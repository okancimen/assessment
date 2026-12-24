// A route rather than public/robots.txt: the web server hands out files in public/
// before the app runs, so eduentry.ai would get this version instead of its own.
export const dynamic = 'force-static'

const BODY = `# All crawlers, including AI search and assistant crawlers, follow the same rules.
User-agent: *
Allow: /api/data/
Allow: /.well-known/
Disallow: /admin/
Disallow: /dashboard/
Disallow: /results/
Disallow: /auth/
Disallow: /api/
Disallow: /*/opengraph-image
Disallow: /opengraph-image

User-agent: GoogleOther
Allow: /

Sitemap: https://eduentry.com/sitemap.xml
`

export function GET() {
  return new Response(BODY, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
