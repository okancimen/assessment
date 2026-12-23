const BASE = 'https://eduentry.com'

type Lang = 'en' | 'es' | 'tr' | 'fr' | 'ar' | 'ru' | 'zh'

// Every page in a set must list the whole set, or Google ignores the hreflang links.
function languages(paths: Record<Lang, string>): Record<string, string> {
  return {
    'en-GB': `${BASE}${paths.en}`,
    es: `${BASE}${paths.es}`,
    tr: `${BASE}${paths.tr}`,
    fr: `${BASE}${paths.fr}`,
    ar: `${BASE}${paths.ar}`,
    ru: `${BASE}${paths.ru}`,
    zh: `${BASE}${paths.zh}`,
    'x-default': `${BASE}${paths.en}`,
  }
}

export const ABOUT_LANGUAGES = languages({
  en: '/about',
  es: '/es/sobre-nosotros',
  tr: '/tr/hakkimizda',
  fr: '/fr/a-propos',
  ar: '/ar/hawlana',
  ru: '/ru/o-nas',
  zh: '/zh/guanyu-women',
})

export const METHODOLOGY_LANGUAGES = languages({
  en: '/methodology',
  es: '/es/metodologia',
  tr: '/tr/metodoloji',
  fr: '/fr/methodologie',
  ar: '/ar/manhajiyya',
  ru: '/ru/metodologiya',
  zh: '/zh/fangfalun',
})

export const POTENTIAL_LANGUAGES = languages({
  en: '/your-childs-potential',
  es: '/es/potencial-de-tu-hijo',
  tr: '/tr/cocugunuzun-potansiyeli',
  fr: '/fr/potentiel-de-votre-enfant',
  ar: '/ar/imkaniyat-tiflik',
  ru: '/ru/potentsial-vashego-rebyonka',
  zh: '/zh/haizi-de-qianli',
})
