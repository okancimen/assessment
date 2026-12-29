// A route rather than public/robots.txt: the web server hands out files in public/
// before the app runs, so eduentry.ai would get this version instead of its own.
export const dynamic = 'force-static'

// Share images are not blocked here: social sites and Google must be able to fetch them.
// next.config.ts sends X-Robots-Tag: noindex for them instead.
// _rsc addresses are Next.js background page loads, not pages.
const BODY = `# All crawlers, including AI search and assistant crawlers, follow the same rules.
User-agent: *
Allow: /api/data/
Allow: /.well-known/
Disallow: /admin/
Disallow: /dashboard/
Disallow: /results/
Disallow: /auth/
Disallow: /api/
Disallow: /*?*_rsc=

User-agent: GoogleOther
Allow: /

Sitemap: https://eduentry.com/sitemap.xml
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
