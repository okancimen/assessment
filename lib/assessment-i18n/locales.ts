export const ASSESSMENT_LOCALES = ['en', 'tr', 'fr', 'es', 'ar', 'ru', 'zh'] as const
export type AssessmentLocale = (typeof ASSESSMENT_LOCALES)[number]

export function toAssessmentLocale(value: unknown): AssessmentLocale {
  return ASSESSMENT_LOCALES.find((l) => l === value) ?? 'en'
}

const LANDING: Record<AssessmentLocale, string> = {
  en: '/academic-assessment',
  tr: '/tr/akademik-degerlendirme',
  fr: '/fr/evaluation-academique',
  es: '/es/evaluacion-academica',
  ar: '/ar/taqyim-acadimi',
  ru: '/ru/akademicheskaya-otsenka',
  zh: '/zh/xueshu-pinggu',
}

const PERSONALITY: Record<AssessmentLocale, string> = {
  en: '/personality-assessment',
  tr: '/tr/kisilik-degerlendirmesi',
  fr: '/fr/evaluation-de-personnalite',
  es: '/es/evaluacion-de-personalidad',
  ar: '/ar/taqyim-al-shakhsiya',
  ru: '/ru/otsenka-lichnosti',
  zh: '/zh/xingge-pinggu',
}

export function assessmentPaths(value: unknown) {
  const locale = toAssessmentLocale(value)
  const prefix = locale === 'en' ? '' : `/${locale}`
  return {
    landing: LANDING[locale],
    personality: PERSONALITY[locale],
    dashboard: `${prefix}/dashboard`,
    register: `${prefix}/auth/register`,
    login: `${prefix}/auth/login`,
  }
}

/** Sign-up or sign-in link that moves a guest's test into the new account. */
export function claimHref(authPath: string, assessmentId: string, guestToken: string): string {
  return `${authPath}?redirect=${encodeURIComponent(`/api/assessment/claim?assessmentId=${assessmentId}&token=${guestToken}`)}`
}

/** True when a write failed only because migration_assessment_locale.sql has not been run. */
export function isMissingLocaleColumn(error: { code?: string; message?: string } | null | undefined): boolean {
  return !!error && (error.code === 'PGRST204' || error.code === '42703') && !!error.message?.includes('locale')
}
