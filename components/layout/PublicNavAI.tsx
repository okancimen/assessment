'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import LanguagePicker from '@/components/ui/LanguagePicker'
import { detectLocale, fellowshipApplyPath, fellowshipPath, schoolApplyPath } from '@/app/ai/_lib/paths'
import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'

type Locale = AssessmentLocale

const TRACKS: Record<Locale, { href: string; label: string; desc: string }[]> = {
  en: [
    { href: '/tech',               label: 'Technology',        desc: 'Coding · Algorithms · Cybersecurity' },
    { href: '/business',           label: 'Business',          desc: 'Strategy · Finance · Operations' },
    { href: '/data-analytics',     label: 'Data Analytics',    desc: 'Charts · SQL · Insights' },
    { href: '/digital-marketing',  label: 'Digital Marketing', desc: 'SEO · Social · Campaigns' },
  ],
  tr: [
    { href: '/tr/teknoloji',         label: 'Teknoloji',         desc: 'Kodlama · Algoritmalar · Siber Güvenlik' },
    { href: '/tr/is-dunyasi',        label: 'İş Dünyası',        desc: 'Strateji · Finans · Operasyon' },
    { href: '/tr/veri-analitigi',    label: 'Veri Analitiği',    desc: 'Grafikler · SQL · İçgörüler' },
    { href: '/tr/dijital-pazarlama', label: 'Dijital Pazarlama', desc: 'SEO · Sosyal Medya · Kampanyalar' },
  ],
  es: [
    { href: '/es/tecnologia',        label: 'Tecnología',        desc: 'Programación · Algoritmos · Ciberseguridad' },
    { href: '/es/empresa',           label: 'Empresa',           desc: 'Estrategia · Finanzas · Operaciones' },
    { href: '/es/analisis-de-datos', label: 'Análisis de datos', desc: 'Gráficos · SQL · Insights' },
    { href: '/es/marketing-digital', label: 'Marketing digital', desc: 'SEO · Redes sociales · Campañas' },
  ],
  fr: [
    { href: '/fr/technologie',        label: 'Technologie',       desc: 'Programmation · Algorithmes · Cybersécurité' },
    { href: '/fr/entreprise',         label: 'Entreprise',        desc: 'Stratégie · Finance · Opérations' },
    { href: '/fr/analyse-de-donnees', label: 'Analyse de données',desc: 'Graphiques · SQL · Insights' },
    { href: '/fr/marketing-digital',  label: 'Marketing digital', desc: 'SEO · Réseaux sociaux · Campagnes' },
  ],
  ar: [
    { href: '/ar/taqniya', label: 'التقنية',         desc: 'البرمجة · الخوارزميات · الأمن السيبراني' },
    { href: '/ar/aamal',   label: 'الأعمال',         desc: 'الاستراتيجية · المالية · العمليات' },
    { href: '/ar/bayanat', label: 'تحليل البيانات',  desc: 'الرسوم البيانية · SQL · الرؤى' },
    { href: '/ar/tawiq',   label: 'التسويق الرقمي',  desc: 'SEO · التواصل الاجتماعي · الحملات' },
  ],
  ru: [
    { href: '/ru/tekhnologii',       label: 'Технологии',         desc: 'Программирование · Алгоритмы · Кибербезопасность' },
    { href: '/ru/biznes',            label: 'Бизнес',             desc: 'Стратегия · Финансы · Операции' },
    { href: '/ru/analiz-dannykh',    label: 'Анализ данных',      desc: 'Графики · SQL · Аналитика' },
    { href: '/ru/tsifrovoy-marketing', label: 'Цифровой маркетинг', desc: 'SEO · Соцсети · Кампании' },
  ],
  zh: [
    { href: '/zh/keji',    label: '科技',     desc: '编程 · 算法 · 网络安全' },
    { href: '/zh/shangye', label: '商业',     desc: '战略 · 金融 · 运营' },
    { href: '/zh/shuju',   label: '数据分析', desc: '图表 · SQL · 洞察' },
    { href: '/zh/yingxiao',label: '数字营销', desc: 'SEO · 社交媒体 · 营销活动' },
  ],
}

const NAV: Record<Locale, { howItWorks: string; tracks: string; signIn: string; applyFree: string; insights: string; fellowship: string }> = {
  en: { howItWorks: 'How it works',        tracks: 'Tracks',       signIn: 'Sign in',         applyFree: 'Start free',                insights: 'Insights',    fellowship: 'Fellowship' },
  tr: { howItWorks: 'Nasıl çalışır',       tracks: 'Alanlar',      signIn: 'Giriş yap',       applyFree: 'Ücretsiz başlat',           insights: 'Görüşler',   fellowship: 'İş Tecrübesi' },
  es: { howItWorks: 'Cómo funciona',       tracks: 'Áreas',        signIn: 'Iniciar sesión',   applyFree: 'Empezar gratis',            insights: 'Insights',    fellowship: 'Programa' },
  fr: { howItWorks: 'Comment ça marche',   tracks: 'Filières',     signIn: 'Se connecter',     applyFree: 'Commencer gratuitement',    insights: 'Insights',    fellowship: 'Programme' },
  ar: { howItWorks: 'كيف يعمل',            tracks: 'المسارات',     signIn: 'تسجيل الدخول',    applyFree: 'ابدأ مجاناً',               insights: 'Insights',    fellowship: 'البرنامج المهني' },
  ru: { howItWorks: 'Как это работает',    tracks: 'Направления',  signIn: 'Войти',            applyFree: 'Начать бесплатно',          insights: 'Insights',    fellowship: 'Программа' },
  zh: { howItWorks: '工作原理',             tracks: '方向',          signIn: '登录',             applyFree: '免费开始',                   insights: '洞察',        fellowship: '实践项目' },
}

const MENU_LABEL: Record<Locale, string> = { en: 'Menu', tr: 'Menü', es: 'Menú', fr: 'Menu', ar: 'القائمة', ru: 'Меню', zh: '菜单' }
const HOME: Record<Locale, string>       = { en: '/en', tr: '/tr', es: '/es', fr: '/fr', ar: '/ar', ru: '/ru', zh: '/zh' }
const BLOG: Record<Locale, string>       = { en: 'https://eduentry.com/blog', tr: 'https://eduentry.com/tr/blog', es: 'https://eduentry.com/es/blog', fr: 'https://eduentry.com/fr/blog', ar: 'https://eduentry.com/ar/blog', ru: 'https://eduentry.com/ru/blog', zh: 'https://eduentry.com/zh/blog' }
const HOW: Record<Locale, string>        = { en: '/en#how-it-works', tr: '/tr#how-it-works', es: '/es#how-it-works', fr: '/fr#how-it-works', ar: '/ar#how-it-works', ru: '/ru#how-it-works', zh: '/zh#how-it-works' }
const INSIGHTS: Record<Locale, string>   = { en: '/insights', tr: '/tr/insights', es: '/insights', fr: '/insights', ar: '/insights', ru: '/insights', zh: '/insights' }

/** The two choices under "Start free": the school student test, and the fellowship form for university students. */
const START: Record<Locale, { school: [string, string]; university: [string, string] }> = {
  en: { school: ['Internship test', 'High school · ages 14–18'], university: ['Fellowship', 'University · Magenta Networks'] },
  tr: { school: ['Staj testi', 'Lise · 14–18 yaş'], university: ['Kariyer programı', 'Üniversite · Magenta Networks'] },
  es: { school: ['Test de prácticas', 'Secundaria · 14–18 años'], university: ['Programa profesional', 'Universidad · Magenta Networks'] },
  fr: { school: ['Test de stage', 'Collège et lycée · 14–18 ans'], university: ['Programme professionnel', 'Université · Magenta Networks'] },
  ar: { school: ['اختبار التدريب المهني', 'المدرسة · 14–18 عاماً'], university: ['البرنامج المهني', 'الجامعة · Magenta Networks'] },
  ru: { school: ['Тест для стажировки', 'Школа · 14–18 лет'], university: ['Карьерная программа', 'Вуз · Magenta Networks'] },
  zh: { school: ['实习测评', '中学生 · 14–18岁'], university: ['职业实践项目', '大学生 · Magenta Networks'] },
}

export default function PublicNavAI() {
  const pathname = usePathname()
  const locale = detectLocale(pathname)
  const nav = NAV[locale]
  const tracks = TRACKS[locale]
  const start = START[locale]
  const isRTL = locale === 'ar'
  // Remember the page the menu was opened on, so that going to another page closes it.
  const [menuPath, setMenuPath] = useState<string | null>(null)
  const menuOpen = menuPath === pathname
  const closeMenu = () => setMenuPath(null)
  const menuLink = 'flex items-center min-h-11 text-[15px] text-white/80 hover:text-white transition-colors'

  return (
    <nav className="sticky top-0 z-50 bg-black border-b border-white/[0.07]">
      <div className="max-w-[1024px] mx-auto px-6 h-11 flex items-center justify-between relative" dir={isRTL ? 'rtl' : undefined}>
        <Link href={HOME[locale]} aria-label="Eduentry.ai — Home">
          {/* long logo — desktop */}
          <Image src="/logo-ai-long.png" alt="Eduentry.ai" width={130} height={40} className="hidden sm:block object-contain" priority />
          {/* short logo — mobile */}
          <Image src="/logo-ai-short.png" alt="Eduentry.ai" width={32} height={27} className="sm:hidden object-contain" priority />
        </Link>

        <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-5 text-xs text-white/70">
          <Link href={HOW[locale]} className="hover:text-white transition-colors">
            {nav.howItWorks}
          </Link>

          {/* Tracks dropdown — CSS-only, no JS */}
          <div className="relative group/tracks">
            <span className="flex items-center gap-1 cursor-default hover:text-white transition-colors select-none">
              {nav.tracks}
              <svg className="w-2 h-2 mt-px" viewBox="0 0 8 5" fill="currentColor" aria-hidden="true">
                <path d="M0 0l4 5 4-5z" />
              </svg>
            </span>
            <div className="invisible opacity-0 group-hover/tracks:visible group-hover/tracks:opacity-100 transition-all duration-150 absolute top-full left-1/2 -translate-x-1/2 pt-3 z-50 pointer-events-none group-hover/tracks:pointer-events-auto">
              <div className="bg-[#111] rounded-2xl border border-white/[0.08] shadow-xl shadow-black/50 p-2 w-56">
                {tracks.map(({ href, label, desc }) => (
                  <Link
                    key={href}
                    href={href}
                    className="block px-3 py-2.5 rounded-xl hover:bg-white/[0.06] transition-colors"
                  >
                    <div className="font-semibold text-white/80 text-xs mb-0.5">{label}</div>
                    <div className="text-[10px] text-white/30">{desc}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link href={BLOG[locale]} className="hover:text-white transition-colors">Blog</Link>
          <Link href={INSIGHTS[locale]} className="hover:text-white transition-colors">
            {nav.insights}
          </Link>
          <Link href={fellowshipPath(locale)} className="hover:text-white transition-colors text-[#A78BFA]/80 hover:text-[#A78BFA]">
            {nav.fellowship}
          </Link>
        </div>

        <div className="flex items-center gap-5">
          <Link href="/auth/login" className="text-xs text-white/70 hover:text-white transition-colors hidden sm:block">
            {nav.signIn}
          </Link>
          {/* Apply dropdown — CSS-only */}
          <div className="relative group/apply">
            <button className="flex items-center gap-1 text-xs font-semibold bg-gradient-to-r from-[#818CF8] to-[#A78BFA] bg-clip-text text-transparent hover:opacity-80 transition-opacity cursor-default select-none">
              {nav.applyFree}
              <svg className="w-2 h-2 mt-px text-[#A78BFA]" viewBox="0 0 8 5" fill="currentColor" aria-hidden="true">
                <path d="M0 0l4 5 4-5z" />
              </svg>
            </button>
            <div className="invisible opacity-0 group-hover/apply:visible group-hover/apply:opacity-100 transition-all duration-150 absolute top-full right-0 pt-3 z-50 pointer-events-none group-hover/apply:pointer-events-auto">
              <div className="bg-[#111] rounded-2xl border border-white/[0.08] shadow-xl shadow-black/50 p-2 w-52">
                <Link
                  href={schoolApplyPath(locale)}
                  prefetch={false}
                  className="block px-3 py-2.5 rounded-xl hover:bg-white/[0.06] transition-colors"
                >
                  <div className="font-semibold text-white/80 text-xs mb-0.5">{start.school[0]}</div>
                  <div className="text-[10px] text-white/30">{start.school[1]}</div>
                </Link>
                <Link
                  href={fellowshipApplyPath(locale)}
                  prefetch={false}
                  className="block px-3 py-2.5 rounded-xl hover:bg-white/[0.06] transition-colors"
                >
                  <div className="font-semibold text-[#A78BFA]/90 text-xs mb-0.5">{start.university[0]}</div>
                  <div className="text-[10px] text-white/30">{start.university[1]}</div>
                </Link>
              </div>
            </div>
          </div>
          <LanguagePicker />
          <button
            type="button"
            onClick={() => setMenuPath(menuOpen ? null : pathname)}
            aria-label={MENU_LABEL[locale]}
            aria-expanded={menuOpen}
            aria-controls="ai-mobile-menu"
            className="md:hidden -me-3 w-11 h-11 flex items-center justify-center text-white/80 hover:text-white"
          >
            <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="ai-mobile-menu"
          dir={isRTL ? 'rtl' : undefined}
          onKeyDown={(e) => { if (e.key === 'Escape') closeMenu() }}
          className="md:hidden border-t border-white/[0.07] bg-black px-6 pt-3 pb-6 max-h-[calc(100dvh-2.75rem)] overflow-y-auto"
        >
          <p className="text-xs text-white/50 pt-2 pb-1">{nav.tracks}</p>
          {tracks.map(({ href, label }) => (
            <Link key={href} href={href} onClick={closeMenu} className={menuLink}>{label}</Link>
          ))}
          <div className="border-t border-white/[0.07] my-3" />
          <Link href={HOW[locale]} onClick={closeMenu} className={menuLink}>{nav.howItWorks}</Link>
          <Link href={INSIGHTS[locale]} onClick={closeMenu} className={menuLink}>{nav.insights}</Link>
          <Link href={fellowshipPath(locale)} onClick={closeMenu} className={menuLink}>{nav.fellowship}</Link>
          <a href={BLOG[locale]} className={menuLink}>Blog</a>
          <div className="border-t border-white/[0.07] my-3" />
          <Link href="/auth/login" onClick={closeMenu} className={menuLink}>{nav.signIn}</Link>
        </div>
      )}
    </nav>
  )
}
