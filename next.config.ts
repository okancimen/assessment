import type { NextConfig } from "next";
import { BLOG_POSTS_TR } from './app/blog/posts-tr'
import { BLOG_POSTS_ES } from './app/blog/posts-es'
import { BLOG_POSTS_FR } from './app/blog/posts-fr'
import { BLOG_POSTS_AR } from './app/blog/posts-ar'
import { BLOG_POSTS_RU } from './app/blog/posts-ru'
import { BLOG_POSTS_ZH } from './app/blog/posts-zh'

const nextConfig: NextConfig = {
  experimental: {},
  turbopack: {
    rules: {
      // All features in polyfill-module.js (trimStart/End, Array.flat/flatMap/at,
      // Object.fromEntries/hasOwn, Promise.finally, URL.canParse) have been
      // baseline in Chrome 111+ / Safari 16.4+ / Firefox 111+ since 2021-2022.
      // Replacing with empty output removes 13 KiB of dead code from every page.
      '**/next/dist/build/polyfills/polyfill-module.js': {
        loaders: [{ loader: './lib/empty-loader.cjs' }],
        as: '*.js',
      },
    },
  },
  async redirects() {
    const localeSlugRedirects = [
      ...BLOG_POSTS_TR.map(p => ({ source: `/blog/${p.slug}`, destination: `https://eduentry.com/tr/blog/${p.slug}`, permanent: true })),
      ...BLOG_POSTS_ES.map(p => ({ source: `/blog/${p.slug}`, destination: `https://eduentry.com/es/blog/${p.slug}`, permanent: true })),
      ...BLOG_POSTS_FR.map(p => ({ source: `/blog/${p.slug}`, destination: `https://eduentry.com/fr/blog/${p.slug}`, permanent: true })),
      ...BLOG_POSTS_AR.map(p => ({ source: `/blog/${p.slug}`, destination: `https://eduentry.com/ar/blog/${p.slug}`, permanent: true })),
      ...BLOG_POSTS_RU.map(p => ({ source: `/blog/${p.slug}`, destination: `https://eduentry.com/ru/blog/${p.slug}`, permanent: true })),
      ...BLOG_POSTS_ZH.map(p => ({ source: `/blog/${p.slug}`, destination: `https://eduentry.com/zh/blog/${p.slug}`, permanent: true })),
    ]
    return [
      // www.eduentry.com → eduentry.com (canonical domain; prevents alternate-with-canonical and redirect errors on www)
      { source: '/:path*', has: [{ type: 'host', value: 'www.eduentry.com' }], destination: 'https://eduentry.com/:path*', permanent: true },
      // www.eduentry.ai → eduentry.ai (no www virtual host configured; return 5xx without this)
      { source: '/:path*', has: [{ type: 'host', value: 'www.eduentry.ai' }], destination: 'https://eduentry.ai/:path*', permanent: true },
      // Old eduentry.ai product URLs (pre-October 2026 site) — redirect to closest equivalents
      { source: '/join',      has: [{ type: 'host', value: 'eduentry.ai' }], destination: '/auth/register', permanent: true },
      { source: '/solutions', has: [{ type: 'host', value: 'eduentry.ai' }], destination: '/',              permanent: true },
      // Explicit blog post redirect — belt-and-suspenders over the host-conditional catch-all below
      // (covers cases where Plesk doesn't forward Host: eduentry.ai exactly)
      { source: '/blog/what-is-a-standardised-score', has: [{ type: 'host', value: 'eduentry.ai' }], destination: 'https://eduentry.com/blog/what-is-a-standardised-score', permanent: true },
      // Pillar hub migrations: old flat URLs → nested silos
      { source: '/11-plus-sas-scores', destination: '/11-plus/sas-scores', permanent: true },
      { source: '/tools/cogat-score-lookup', destination: '/us/cogat-score-lookup', permanent: true },
      { source: '/internship/assessment/:id/question', destination: '/assessment/:id/question', permanent: true },
      { source: '/internship/assessment/:id/complete', destination: '/assessment/:id/complete', permanent: true },
      { source: '/internship/results/:id',             destination: '/assessment/:id/results',  permanent: true },
      // TR locale track slug redirects (old English slugs → Turkish slugs)
      { source: '/tr/tech',              destination: '/tr/teknoloji',         permanent: true },
      { source: '/tr/business',          destination: '/tr/is-dunyasi',        permanent: true },
      { source: '/tr/data-analytics',    destination: '/tr/veri-analitigi',    permanent: true },
      { source: '/tr/digital-marketing', destination: '/tr/dijital-pazarlama', permanent: true },
      // ES locale track slug redirects (old English slugs → Spanish slugs)
      { source: '/es/tech',              destination: '/es/tecnologia',         permanent: true },
      { source: '/es/business',          destination: '/es/empresa',            permanent: true },
      { source: '/es/data-analytics',    destination: '/es/analisis-de-datos',  permanent: true },
      { source: '/es/digital-marketing', destination: '/es/marketing-digital',  permanent: true },
      // TR blog post slug redirects (old English slugs → Turkish slugs)
      // Destinations are absolute so eduentry.ai hits these as single hops (no middleware double-hop)
      { source: '/tr/blog/early-internship-child-development-career',    destination: 'https://eduentry.com/tr/blog/erken-yas-staj-cocuk-gelisimi-kariyer',    permanent: true },
      { source: '/tr/blog/high-school-internship-benefits-university',   destination: 'https://eduentry.com/tr/blog/lise-staji-faydalari-universite',           permanent: true },
      { source: '/tr/blog/business-work-experience-high-school-uk',      destination: 'https://eduentry.com/tr/blog/is-deneyimi-lise-ingiltere',                permanent: true },
      { source: '/tr/blog/how-to-get-tech-internship-before-university', destination: 'https://eduentry.com/tr/blog/universiteden-once-teknoloji-staji',        permanent: true },
      { source: '/tr/blog/how-does-your-child-compare-globally',         destination: 'https://eduentry.com/tr/blog/cocugunuz-dunyada-nerede-duruyor',          permanent: true },
      // Turkish PISA posts merged: five overlapping articles → “PISA nedir” and “kaçıncı sırada”
      { source: '/tr/blog/pisa-nedir-is-hayatini-sekillendiren-sinav', destination: 'https://eduentry.com/tr/blog/pisa-nedir-cocugunuz-nasil-hazirlanir', permanent: true },
      { source: '/blog/pisa-nedir-is-hayatini-sekillendiren-sinav', destination: 'https://eduentry.com/tr/blog/pisa-nedir-cocugunuz-nasil-hazirlanir', permanent: true },
      { source: '/tr/blog/pisa-2025-kuresel-egitim-krizi-ebeveynlerin-bilmesi-gerekenler', destination: 'https://eduentry.com/tr/blog/pisa-2025-turkiye-sonuclari-kacinci-sirada', permanent: true },
      { source: '/blog/pisa-2025-kuresel-egitim-krizi-ebeveynlerin-bilmesi-gerekenler', destination: 'https://eduentry.com/tr/blog/pisa-2025-turkiye-sonuclari-kacinci-sirada', permanent: true },
      { source: '/tr/blog/pisa-2025-global-egitim-krizi-ebeveyn-rehberi', destination: 'https://eduentry.com/tr/blog/pisa-2025-turkiye-sonuclari-kacinci-sirada', permanent: true },
      { source: '/blog/pisa-2025-global-egitim-krizi-ebeveyn-rehberi', destination: 'https://eduentry.com/tr/blog/pisa-2025-turkiye-sonuclari-kacinci-sirada', permanent: true },
      // ES blog post slug redirects (old English slugs → Spanish slugs)
      { source: '/es/blog/early-internship-child-development-career',    destination: 'https://eduentry.com/es/blog/practicas-tempranas-desarrollo-infantil-carrera', permanent: true },
      { source: '/es/blog/high-school-internship-benefits-university',   destination: 'https://eduentry.com/es/blog/practicas-instituto-beneficios-universidad',       permanent: true },
      { source: '/es/blog/business-work-experience-high-school-uk',      destination: 'https://eduentry.com/es/blog/experiencia-empresarial-instituto-reino-unido',    permanent: true },
      { source: '/es/blog/how-to-get-tech-internship-before-university', destination: 'https://eduentry.com/es/blog/practicas-tecnologia-antes-universidad',           permanent: true },
      { source: '/es/blog/how-does-your-child-compare-globally',         destination: 'https://eduentry.com/es/blog/como-se-compara-tu-hijo-a-nivel-mundial',          permanent: true },
      // Duplicate NSW OC posts — consolidate into the newer, better-optimised post
      { source: '/blog/australia-oc-test-guide', destination: '/blog/nsw-opportunity-class-test-guide', permanent: true },
      // Malformed slug variants Google found via AI-generated queries — redirect to canonical posts
      { source: '/blog/grammar-school-entry-requirements', destination: '/blog/grammar-school-entry-requirements-2026', permanent: true },
      { source: '/blog/grammar-school-entry-requirements-release', destination: '/blog/grammar-school-entry-requirements-2026', permanent: true },
      { source: '/blog/grammar-school-entry-requirements-requirements-2026-scores-percentiles-and-how-to-qualify', destination: '/blog/grammar-school-entry-requirements-2026', permanent: true },
      { source: '/blog/nwea-map-rit-score-by-grade', destination: '/blog/nwea-map-percentile-chart-2026', permanent: true },
      { source: '/blog/nwea-map-rit-scores-by-grade-level-2026', destination: '/blog/nwea-map-percentile-chart-2026', permanent: true },
      // Merged into the percentile chart: both answered "is this a good MAP score?"
      { source: '/blog/what-is-a-good-nwea-map-score', destination: '/blog/nwea-map-percentile-chart-2026', permanent: true },
      // Same guide published twice; the removed copies showed the English article
      { source: '/blog/comment-trouver-stage-etudiant', destination: '/fr/blog/comment-trouver-un-stage-etudiant', permanent: true },
      { source: '/fr/blog/comment-trouver-stage-etudiant', destination: '/fr/blog/comment-trouver-un-stage-etudiant', permanent: true },
      { source: '/blog/como-encontrar-practicas-estudiante', destination: '/es/blog/como-encontrar-practicas-siendo-estudiante', permanent: true },
      { source: '/es/blog/como-encontrar-practicas-estudiante', destination: '/es/blog/como-encontrar-practicas-siendo-estudiante', permanent: true },
      { source: '/blog/us-gifted-program-testing-guide', destination: '/blog/gifted-program-testing-guide', permanent: true },
      // Post linked from content-uae.tsx but never written — redirect to closest UAE equivalent
      { source: '/blog/a-level-what-is-it', destination: '/blog/dubai-high-school-gcse-ib-guide', permanent: true },
      // Google crawled Cyrillic-ъ variant of this RU slug (razъyasneniye vs razyasneniye)
      { source: '/ru/blog/bally-nwea-map-raz%D1%8Ayasneniye', destination: '/ru/blog/bally-nwea-map-razyasneniye', permanent: true },
      // ZH PISA post: Google found slug from an early draft — redirect to canonical ZH slug
      { source: '/zh/blog/pisa-2025-gongzuo-jingyan-xuesheng-zhunbei', destination: '/zh/blog/pisa-shi-shenme-2025-chengji-yu-zhiye-fazhan', permanent: true },
      // contentSlug accidentally indexed by Google — redirect directly to canonical Turkish slug on eduentry.com
      { source: '/blog/international-internship-programs-tr', destination: 'https://eduentry.com/tr/blog/uluslararasi-staj-programlari', permanent: true },
      // Locale internship pages that exist in robots.txt but have no route — redirect to eduentry.ai
      { source: '/ar/tadrib', destination: 'https://eduentry.ai/ar', permanent: true },
      { source: '/ru/stazhirovka', destination: 'https://eduentry.ai/ru', permanent: true },
      // Trailing dot typo from external links
      { source: '/blog/nwea-map-scores-explained.', destination: '/blog/nwea-map-scores-explained', permanent: true },
      // Internship cluster consolidation — overlapping posts redirected to single canonical post
      { source: '/blog/early-internship-child-development-career',            destination: '/blog/high-school-internship-benefits-university', permanent: true },
      { source: '/blog/business-work-experience-high-school-uk',              destination: '/blog/high-school-internship-benefits-university', permanent: true },
      { source: '/blog/business-work-experience-year-12',                     destination: '/blog/high-school-internship-benefits-university', permanent: true },
      { source: '/blog/oecd-teenage-work-experience-career-outcomes',         destination: '/blog/high-school-internship-benefits-university', permanent: true },
      { source: '/blog/oecd-teenage-part-time-work-benefits',                 destination: '/blog/high-school-internship-benefits-university', permanent: true },
      // GA-recorded 404 URL — redirect to canonical internship post
      { source: '/blog/part-time-jobs-for-teenagers-benefits-backed-by-oecd', destination: '/blog/high-school-internship-benefits-university', permanent: true },
      // Trailing slash variants
      { source: '/privacy/', destination: '/privacy', permanent: true },
      // /home has no route — redirect to the real homepage
      { source: '/home', destination: '/', permanent: true },
      // Legacy PHP endpoint from pre-Next.js site
      { source: '/api.php', destination: '/', permanent: true },
      { source: '/index.php', destination: '/', permanent: true },
      // Strip /en/ prefix — English content lives at the root, not under /en/
      // Use :path+ (one-or-more) so /en alone is served by app/ai/en/page.tsx;
      // :path* (zero-or-more) produced an empty Location header for bare /en.
      { source: '/en/:path+', destination: '/:path+', permanent: true },
      // Locale blog slugs — redirect /blog/[locale-slug] → /[locale]/blog/[locale-slug]
      ...localeSlugRedirects,
      // Catch-all: any remaining /tr/blog/* or /es/blog/* slugs (including locale-native slugs
      // found by Google) forward to eduentry.com — specific redirects above take priority
      { source: '/tr/blog/:path*', has: [{ type: 'host', value: 'eduentry.ai' }], destination: 'https://eduentry.com/tr/blog/:path*', permanent: true },
      { source: '/es/blog/:path*', has: [{ type: 'host', value: 'eduentry.ai' }], destination: 'https://eduentry.com/es/blog/:path*', permanent: true },
      { source: '/fr/blog/:path*', has: [{ type: 'host', value: 'eduentry.ai' }], destination: 'https://eduentry.com/fr/blog/:path*', permanent: true },
      { source: '/ar/blog/:path*', has: [{ type: 'host', value: 'eduentry.ai' }], destination: 'https://eduentry.com/ar/blog/:path*', permanent: true },
      { source: '/ru/blog/:path*', has: [{ type: 'host', value: 'eduentry.ai' }], destination: 'https://eduentry.com/ru/blog/:path*', permanent: true },
      { source: '/zh/blog/:path*', has: [{ type: 'host', value: 'eduentry.ai' }], destination: 'https://eduentry.com/zh/blog/:path*', permanent: true },
      // Blog lives on eduentry.com — catch-all for any /blog/* hit on eduentry.ai
      { source: '/blog/:path*', has: [{ type: 'host', value: 'eduentry.ai' }], destination: 'https://eduentry.com/blog/:path*', permanent: true },
      // Trailing slash locale homepages
      { source: '/ru/', destination: '/ru', permanent: true },
      { source: '/tr/', destination: '/tr', permanent: true },
      { source: '/es/', destination: '/es', permanent: true },
      { source: '/zh/', destination: '/zh', permanent: true },
      { source: '/fr/', destination: '/fr', permanent: true },
      { source: '/ar/', destination: '/ar', permanent: true },
      // /.well-known/llms.txt → /llms.txt (some LLM agents hard-code this discovery path)
      { source: '/.well-known/llms.txt', destination: '/llms.txt', permanent: false },
    ]
  },
  async headers() {
    return [
      {
        // Explicitly opt in to text/data mining (W3C TDM spec)
        source: '/(.*)',
        headers: [{ key: 'Tdm-Reservation', value: '0' }],
      },
      // Share images: fetchable by social sites and Google, but kept out of search results
      { source: '/opengraph-image', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
      { source: '/:path*/opengraph-image', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
      {
        // Point API crawlers at the OpenAPI spec
        source: '/api/data/:path*',
        headers: [{ key: 'Link', value: '<https://eduentry.com/.well-known/openapi.json>; rel="describedby"' }],
      },
    ]
  },
  compress: true,
  env: {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://xronkbdtsnjibwhuelni.supabase.co',
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? 'sb_publishable_ZBLYeo0O_2chDEH7eZJ97A_wc236K0P',
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
