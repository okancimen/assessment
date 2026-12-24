import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

const SUPPORTED_LANGS = ['tr', 'fr', 'es', 'ar', 'ru', 'zh'] as const

function detectLanguage(acceptLanguage: string | null): string {
  if (!acceptLanguage) return 'en'
  const langs = acceptLanguage
    .split(',')
    .map(part => {
      const [tag, q] = part.trim().split(';q=')
      return { code: tag.trim().toLowerCase().split('-')[0], q: q ? parseFloat(q) : 1.0 }
    })
    .sort((a, b) => b.q - a.q)
  for (const { code } of langs) {
    if ((SUPPORTED_LANGS as readonly string[]).includes(code)) return code
    if (code === 'en') return 'en'
  }
  return 'en'
}

const LOCALE_LANG: Record<string, string> = { tr: 'tr', es: 'es', fr: 'fr', ar: 'ar', ru: 'ru', zh: 'zh' }

const INTERNSHIP_PAGES: Record<string, string> = {
  '/internship': '/en',
  '/es/practicas': '/es',
  '/fr/stage': '/fr',
  '/ar/tadrib': '/ar',
  '/ru/stazhirovka': '/ru',
  '/zh/shixi': '/zh',
}

export async function proxy(request: NextRequest) {
  // ── eduentry.ai hostname routing ──────────────────────────────────────
  const hostname = request.headers.get('host') ?? ''
  const isAI = hostname === 'eduentry.ai' || hostname === 'www.eduentry.ai'

  // eduentry.com homepage: redirect to preferred language
  // Cookie lang_pref (set by language picker) takes precedence over Accept-Language
  if (!isAI && request.nextUrl.pathname === '/') {
    const cookie = request.cookies.get('lang_pref')?.value
    const valid = [...SUPPORTED_LANGS, 'en'] as string[]
    const lang = (cookie && valid.includes(cookie)) ? cookie : detectLanguage(request.headers.get('accept-language'))
    if (lang !== 'en') {
      return NextResponse.redirect(new URL(`/${lang}`, request.url))
    }
  }

  if (!isAI) {
    const { pathname } = request.nextUrl
    // The internship assessment lives on eduentry.ai
    const internshipPage = INTERNSHIP_PAGES[pathname.replace(/\/$/, '')]
    if (internshipPage) {
      return NextResponse.redirect(`https://eduentry.ai${internshipPage}`, 301)
    }
    // eduentry.ai pages are served from /ai internally; never expose them on eduentry.com
    if (/^\/ai(?:\/|$)/.test(pathname)) {
      return NextResponse.redirect(`https://eduentry.ai${pathname.slice(3) || '/'}${request.nextUrl.search}`, 301)
    }
  }

  if (isAI) {
    const { pathname } = request.nextUrl

    // Root: redirect to the browser's preferred language
    if (pathname === '/') {
      const lang = detectLanguage(request.headers.get('accept-language'))
      return NextResponse.redirect(new URL(`/${lang}`, request.url))
    }

    // The blog lives on eduentry.com only: one copy of each post for Google
    if (/^\/(?:(?:tr|es|fr|ar|ru|zh)\/)?blog(?:\/|$)/.test(pathname)) {
      return NextResponse.redirect(`https://eduentry.com${pathname}${request.nextUrl.search}`, 301)
    }

    // eduentry.com-only content hubs: redirect to canonical rather than falling
    // through to Nginx catch-all (which bounces unknown paths to / then /en)
    if (
      pathname === '/grammar-schools' || pathname.startsWith('/grammar-schools/') ||
      pathname === '/11-plus'          || pathname.startsWith('/11-plus/') ||
      pathname === '/uae'              || pathname.startsWith('/uae/') ||
      pathname === '/us'               || pathname.startsWith('/us/') ||
      pathname === '/subjects'         || pathname.startsWith('/subjects/') ||
      pathname === '/tools'            || pathname.startsWith('/tools/') ||
      pathname === '/your-childs-potential' ||
      pathname === '/personality-assessment' || pathname.startsWith('/personality-assessment/') ||
      pathname === '/academic-assessment'    || pathname.startsWith('/academic-assessment/')
    ) {
      return NextResponse.redirect(`https://eduentry.com${pathname}${request.nextUrl.search}`, 301)
    }

    // Marketing, track pages, auth, sitemap, robots → /ai/*
    if (
      pathname === '/work-experience' || pathname.startsWith('/work-experience/') ||
      pathname === '/insights' || pathname.startsWith('/insights/') ||
      pathname === '/tech' ||
      pathname === '/business' ||
      pathname === '/data-analytics' ||
      pathname === '/digital-marketing' ||
      pathname === '/about' ||
      pathname === '/en' || pathname.startsWith('/en/') ||
      pathname === '/fr' || pathname.startsWith('/fr/') ||
      pathname === '/es' || pathname.startsWith('/es/') ||
      pathname === '/tr' || pathname.startsWith('/tr/') ||
      pathname === '/ar' || pathname.startsWith('/ar/') ||
      pathname === '/ru' || pathname.startsWith('/ru/') ||
      pathname === '/zh' || pathname.startsWith('/zh/') ||
      pathname === '/auth' || pathname.startsWith('/auth/') ||
      pathname === '/sitemap.xml' ||
      pathname === '/robots.txt' ||
      pathname === '/llms.txt' ||
      pathname === '/api/mcp'
    ) {
      // app/layout.tsx reads x-locale for the <html lang> attribute
      const headers = new Headers(request.headers)
      headers.set('x-locale', LOCALE_LANG[pathname.split('/')[1]] ?? 'en-GB')
      return NextResponse.rewrite(new URL(`/ai${pathname}`, request.url), { request: { headers } })
    }
    // Functional routes → reuse existing internship/shared pages
    const rewrites: [string, string][] = [
      ['/register', '/internship/register'],
      ['/apply',    '/internship/apply'],
    ]
    for (const [from, to] of rewrites) {
      if (pathname === from || pathname.startsWith(from + '/')) {
        return NextResponse.rewrite(new URL(to + pathname.slice(from.length), request.url))
      }
    }
    // /assessment/*, /auth/*, /dashboard, /admin/*, /api/* pass through
  }
  // ─────────────────────────────────────────────────────────────────────

  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const isAuthRoute = request.nextUrl.pathname.startsWith('/auth')
  const isPublicRoute =
    request.nextUrl.pathname === '/' ||
    isAuthRoute ||
    request.nextUrl.pathname.startsWith('/api') ||
    /^\/[a-z]{2}(\/|$)/.test(request.nextUrl.pathname) ||
    request.nextUrl.pathname.startsWith('/methodology') ||
    request.nextUrl.pathname.startsWith('/about') ||
    request.nextUrl.pathname.startsWith('/11-plus') ||
    request.nextUrl.pathname.startsWith('/subjects') ||
    request.nextUrl.pathname === '/uae' ||
    request.nextUrl.pathname.startsWith('/uae/') ||
    request.nextUrl.pathname === '/verbal-reasoning-test' ||
    request.nextUrl.pathname === '/non-verbal-reasoning-test' ||
    request.nextUrl.pathname === '/character-strengths-survey' ||
    request.nextUrl.pathname.startsWith('/blog') ||
    request.nextUrl.pathname.startsWith('/demo') ||
    request.nextUrl.pathname.startsWith('/tools') ||
    request.nextUrl.pathname.startsWith('/grammar-schools') ||
    request.nextUrl.pathname.startsWith('/privacy') ||
    request.nextUrl.pathname.startsWith('/terms') ||
    request.nextUrl.pathname.startsWith('/search') ||
    request.nextUrl.pathname.startsWith('/internship') ||
    request.nextUrl.pathname.startsWith('/guardian/') ||
    request.nextUrl.pathname.startsWith('/sample-report') ||
    request.nextUrl.pathname.startsWith('/your-childs-potential') ||
    request.nextUrl.pathname.startsWith('/personality-assessment') ||
    request.nextUrl.pathname.startsWith('/assessment') ||
    request.nextUrl.pathname.startsWith('/academic-assessment') ||
    request.nextUrl.pathname.startsWith('/ai') ||
    request.nextUrl.pathname === '/robots.txt' ||
    request.nextUrl.pathname === '/sitemap.xml' ||
    request.nextUrl.pathname === '/llms.txt' ||
    request.nextUrl.pathname === '/llms-full.txt' ||
    request.nextUrl.pathname === '/manifest.json' ||
    request.nextUrl.pathname === '/ai-catalog.json' ||
    request.nextUrl.pathname === '/blog/feed.xml' ||
    request.nextUrl.pathname.startsWith('/.well-known/')

  if (!user && !isPublicRoute) {
    const url = request.nextUrl.clone()
    url.pathname = '/auth/login'
    return NextResponse.redirect(url)
  }

  if (user && isAuthRoute) {
    const url = request.nextUrl.clone()
    url.pathname = '/dashboard'
    return NextResponse.redirect(url)
  }

  const localeSegment = request.nextUrl.pathname.split('/')[1]
  supabaseResponse.headers.set('x-locale', LOCALE_LANG[localeSegment] ?? 'en-GB')

  return supabaseResponse
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}
