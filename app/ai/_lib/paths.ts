import { ASSESSMENT_LOCALES, type AssessmentLocale } from '@/lib/assessment-i18n/locales'

export function detectLocale(pathname: string): AssessmentLocale {
  const first = pathname.split('/')[1]
  return ASSESSMENT_LOCALES.find((l) => l === first) ?? 'en'
}

const localePath = (locale: AssessmentLocale, path: string) => (locale === 'en' ? path : `/${locale}${path}`)

/** School students: account form, application form, then the test. */
export const schoolApplyPath = (locale: AssessmentLocale) => localePath(locale, '/apply')
export const schoolRegisterPath = (locale: AssessmentLocale) => localePath(locale, '/register')
export const fellowshipPath = (locale: AssessmentLocale) => localePath(locale, '/work-experience')
export const fellowshipApplyPath = (locale: AssessmentLocale) => localePath(locale, '/work-experience/apply')

/** Pages that exist in every language under a different address. */
const TRANSLATED: Record<AssessmentLocale, string>[] = [
  { en: '/tech', tr: '/tr/teknoloji', es: '/es/tecnologia', fr: '/fr/technologie', ar: '/ar/taqniya', ru: '/ru/tekhnologii', zh: '/zh/keji' },
  { en: '/business', tr: '/tr/is-dunyasi', es: '/es/empresa', fr: '/fr/entreprise', ar: '/ar/aamal', ru: '/ru/biznes', zh: '/zh/shangye' },
  { en: '/data-analytics', tr: '/tr/veri-analitigi', es: '/es/analisis-de-datos', fr: '/fr/analyse-de-donnees', ar: '/ar/bayanat', ru: '/ru/analiz-dannykh', zh: '/zh/shuju' },
  { en: '/digital-marketing', tr: '/tr/dijital-pazarlama', es: '/es/marketing-digital', fr: '/fr/marketing-digital', ar: '/ar/tawiq', ru: '/ru/tsifrovoy-marketing', zh: '/zh/yingxiao' },
]
const SAME_PATH = ['/apply', '/register', '/work-experience', '/work-experience/apply']

/** Turkish articles with no English version. */
const TURKISH_ONLY = ['uluslararasi-staj-programi-2026', 'ulusal-staj-programi-rehberi']

/** The same page in another language, or that language's home page if there is none. */
export function pathInLocale(pathname: string, target: AssessmentLocale): string {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  const current = detectLocale(path)
  if (current === target) return path

  const track = TRANSLATED.find((t) => t[current] === path)
  if (track) return track[target]

  const bare = path.startsWith(`/${current}/`) ? path.slice(current.length + 1) : path
  if (SAME_PATH.includes(bare)) return localePath(target, bare)

  // Articles exist in English and Turkish only
  if ((target === 'en' || target === 'tr') && /^\/insights(\/|$)/.test(bare)) {
    const slug = bare.split('/')[2]
    return localePath(target, slug && TURKISH_ONLY.includes(slug) ? '/insights' : bare)
  }
  return `/${target}`
}
