import type { MetadataRoute } from 'next'
import { BLOG_POSTS } from './blog/posts'
import { BLOG_POSTS_ES } from './blog/posts-es'
import { BLOG_POSTS_TR } from './blog/posts-tr'
import { BLOG_POSTS_FR } from './blog/posts-fr'
import { BLOG_POSTS_AR } from './blog/posts-ar'
import { BLOG_POSTS_RU } from './blog/posts-ru'
import { BLOG_POSTS_ZH } from './blog/posts-zh'
import { REDIRECTED_EN_SLUGS, englishPostLanguages, localePostLanguages } from '@/lib/blog-alternates'
import { ABOUT_LANGUAGES, METHODOLOGY_LANGUAGES, POTENTIAL_LANGUAGES } from '@/lib/page-alternates'
import { SAMPLE_REPORT_PATHS } from '@/components/sample-report/paths'

const BASE = 'https://eduentry.com'

const SAMPLE_REPORT_ALTERNATES = {
  languages: {
    'en-GB': `${BASE}${SAMPLE_REPORT_PATHS.en}`,
    es: `${BASE}${SAMPLE_REPORT_PATHS.es}`,
    tr: `${BASE}${SAMPLE_REPORT_PATHS.tr}`,
    fr: `${BASE}${SAMPLE_REPORT_PATHS.fr}`,
    ar: `${BASE}${SAMPLE_REPORT_PATHS.ar}`,
    ru: `${BASE}${SAMPLE_REPORT_PATHS.ru}`,
    zh: `${BASE}${SAMPLE_REPORT_PATHS.zh}`,
    'x-default': `${BASE}${SAMPLE_REPORT_PATHS.en}`,
  },
}

const PERSONALITY_ALTERNATES = {
  languages: {
    'en-GB': `${BASE}/personality-assessment`,
    es: `${BASE}/es/evaluacion-de-personalidad`,
    tr: `${BASE}/tr/kisilik-degerlendirmesi`,
    fr: `${BASE}/fr/evaluation-de-personnalite`,
    ar: `${BASE}/ar/taqyim-al-shakhsiya`,
    ru: `${BASE}/ru/otsenka-lichnosti`,
    zh: `${BASE}/zh/xingge-pinggu`,
    'x-default': `${BASE}/personality-assessment`,
  },
}

const ACADEMIC_ALTERNATES = {
  languages: {
    'en-GB': `${BASE}/academic-assessment`,
    es: `${BASE}/es/evaluacion-academica`,
    tr: `${BASE}/tr/akademik-degerlendirme`,
    fr: `${BASE}/fr/evaluation-academique`,
    ar: `${BASE}/ar/taqyim-acadimi`,
    ru: `${BASE}/ru/akademicheskaya-otsenka`,
    zh: `${BASE}/zh/xueshu-pinggu`,
    'x-default': `${BASE}/academic-assessment`,
  },
}

const PERSONALITY_SAMPLE_ALTERNATES = {
  languages: {
    'en-GB': `${BASE}/sample-report/personality`,
    es: `${BASE}/es/informe-de-ejemplo-personalidad`,
    tr: `${BASE}/tr/kisilik-ornek-rapor`,
    fr: `${BASE}/fr/exemple-rapport-personnalite`,
    ar: `${BASE}/ar/namudhaj-taqrir-shakhsiya`,
    ru: `${BASE}/ru/primer-otcheta-lichnosti`,
    zh: `${BASE}/zh/xingge-yangben-baogao`,
    'x-default': `${BASE}/sample-report/personality`,
  },
}

const SUBJECTS = ['english', 'maths', 'verbal-reasoning', 'non-verbal-reasoning']

function maxDate(...dates: (string | undefined)[]): string {
  return dates.filter(Boolean).sort().at(-1) as string
}

const latestEN = maxDate(...BLOG_POSTS.map((p) => p.dateModified ?? p.date))
const latestES = maxDate(...BLOG_POSTS_ES.map((p) => p.dateModified ?? p.date))
const latestTR = maxDate(...BLOG_POSTS_TR.map((p) => p.dateModified ?? p.date))
const latestFR = maxDate(...BLOG_POSTS_FR.map((p) => p.dateModified ?? p.date))
const latestAR = maxDate(...BLOG_POSTS_AR.map((p) => p.dateModified ?? p.date))
const latestRU = maxDate(...BLOG_POSTS_RU.map((p) => p.dateModified ?? p.date))
const latestZH = maxDate(...BLOG_POSTS_ZH.map((p) => p.dateModified ?? p.date))

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE,
      lastModified: '2026-10-10',
      changeFrequency: 'monthly',
      priority: 1.0,
      alternates: { languages: { 'en-GB': BASE, es: `${BASE}/es`, tr: `${BASE}/tr`, fr: `${BASE}/fr`, ar: `${BASE}/ar`, ru: `${BASE}/ru`, zh: `${BASE}/zh`, 'x-default': BASE } },
    },
    { url: `${BASE}/11-plus-assessment`,               lastModified: '2026-12-21', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/verbal-reasoning-test`,            lastModified: '2026-12-21', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/non-verbal-reasoning-test`,        lastModified: '2026-12-21', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/character-strengths-survey`,       lastModified: '2026-12-21', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/11-plus`,                         lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/11-plus/sas-scores`,              lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/11-plus/gl-vs-cem`,               lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/11-plus/verbal-reasoning`,        lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/11-plus/non-verbal-reasoning`,    lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/uae`,                             lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/uae/cat4-test-guide`,             lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/uae/dubai-gifted-schools`,        lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/uae/khda-school-admissions`,      lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/us`,                              lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/us/cogat-score-lookup`,           lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/us/nwea-map-scores`,              lastModified: '2026-12-23', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/us/gifted-program-testing`,       lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/grammar-schools`,           lastModified: '2026-11-14', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/grammar-schools/kent`,         lastModified: '2026-11-14', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/grammar-schools/buckinghamshire`, lastModified: '2026-11-14', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/grammar-schools/birmingham`,   lastModified: '2026-11-14', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/grammar-schools/london-barnet`, lastModified: '2026-11-14', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/grammar-schools/london-sutton`, lastModified: '2026-11-14', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/grammar-schools/hertfordshire`, lastModified: '2026-11-14', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/grammar-schools/essex`,        lastModified: '2026-11-14', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/grammar-schools/gloucestershire`, lastModified: '2026-11-14', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/grammar-schools/berkshire`,    lastModified: '2026-11-14', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/grammar-schools/trafford`,     lastModified: '2026-11-14', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/grammar-schools/wiltshire`,    lastModified: '2026-11-14', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/subjects`,        lastModified: '2026-09-09', changeFrequency: 'monthly', priority: 0.8 },
    {
      url: `${BASE}/about`,
      lastModified: '2026-10-04',
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: { languages: ABOUT_LANGUAGES },
    },
    {
      url: `${BASE}/methodology`,
      lastModified: '2026-10-04',
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: { languages: METHODOLOGY_LANGUAGES },
    },
    { url: `${BASE}/demo`,            lastModified: '2026-06-29', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/tools/nwea-rit-calculator`, lastModified: '2026-12-23', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/tools/map-percentile-calculator`, lastModified: '2026-12-23', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/tools/map-scores-by-grade-level-2026`, lastModified: '2026-12-23', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/tools/cat4-score-lookup`,          lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/tools/11-plus-sas-checker`,        lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/tools/pisa-score-lookup`,          lastModified: '2026-12-09', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/sample-report`,   lastModified: '2026-10-04', changeFrequency: 'monthly', priority: 0.8, alternates: SAMPLE_REPORT_ALTERNATES },
    { url: `${BASE}/sample-report/personality`, lastModified: '2026-10-13', changeFrequency: 'monthly', priority: 0.8, alternates: PERSONALITY_SAMPLE_ALTERNATES },
    {
      url: `${BASE}/blog`,
      lastModified: latestEN,
      changeFrequency: 'weekly',
      priority: 0.7,
      alternates: { languages: { 'en-GB': `${BASE}/blog`, es: `${BASE}/es/blog`, tr: `${BASE}/tr/blog`, fr: `${BASE}/fr/blog`, ar: `${BASE}/ar/blog`, ru: `${BASE}/ru/blog`, zh: `${BASE}/zh/blog`, 'x-default': `${BASE}/blog` } },
    },
    { url: `${BASE}/privacy`,         lastModified: '2026-06-14', changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${BASE}/terms`,           lastModified: '2026-06-14', changeFrequency: 'yearly',  priority: 0.3 },
    {
      url: `${BASE}/your-childs-potential`,
      lastModified: '2026-10-02',
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: { languages: POTENTIAL_LANGUAGES },
    },
    {
      url: `${BASE}/personality-assessment`,
      lastModified: '2026-10-10',
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: PERSONALITY_ALTERNATES,
    },
    {
      url: `${BASE}/academic-assessment`,
      lastModified: '2026-10-11',
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: ACADEMIC_ALTERNATES,
    },
  ]

  const subjectPages: MetadataRoute.Sitemap = SUBJECTS.map((slug) => ({
    url: `${BASE}/subjects/${slug}`,
    lastModified: '2026-09-23',
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const HIGH_PRIORITY_BLOG_SLUGS = new Set([
    'how-to-prepare-for-11-plus',
    'grammar-school-entry-requirements-2026',
    'free-11-plus-practice-test-online',
    'verbal-reasoning-11-plus-guide',
    'non-verbal-reasoning-11-plus-guide',
    'what-is-a-standardised-score',
    'how-to-prepare-for-gcse',
    'global-academic-benchmarks-report-2026',
    'gifted-program-testing-guide',
    'nwea-map-percentile-chart-2026',
    'nwea-map-scores-explained',
    'nwea-map-test-prep',
    'singapore-gep-test-guide',
    'isee-ssat-private-school-guide',
    'high-school-internship-benefits-university',
    'character-strengths-academic-success',
    'australia-gate-gifted-program',
    'uae-cat4-test-guide',
    'cogat-scores-explained',
    'nsw-opportunity-class-test-guide',
    'pisa-2025-turkiye-sonuclari-kacinci-sirada',
  ])

  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.filter((post) => !REDIRECTED_EN_SLUGS.has(post.slug)).map((post) => {
    const s = post.slug
    return {
      url: `${BASE}/blog/${s}`,
      lastModified: post.dateModified ?? post.date,
      changeFrequency: 'monthly' as const,
      priority: HIGH_PRIORITY_BLOG_SLUGS.has(s) ? 0.8 : 0.7,
      alternates: { languages: englishPostLanguages(s) },
    }
  })

  const esPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/es`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: { languages: { es: `${BASE}/es`, 'en-GB': BASE, tr: `${BASE}/tr`, fr: `${BASE}/fr`, ar: `${BASE}/ar`, ru: `${BASE}/ru`, zh: `${BASE}/zh`, 'x-default': BASE } },
    },
    {
      url: `${BASE}/es/blog`,
      lastModified: latestES,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
      alternates: { languages: { es: `${BASE}/es/blog`, 'en-GB': `${BASE}/blog`, tr: `${BASE}/tr/blog`, fr: `${BASE}/fr/blog`, ar: `${BASE}/ar/blog`, ru: `${BASE}/ru/blog`, zh: `${BASE}/zh/blog`, 'x-default': `${BASE}/blog` } },
    },
    {
      url: `${BASE}/es/sobre-nosotros`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: { languages: ABOUT_LANGUAGES },
    },
    {
      url: `${BASE}/es/metodologia`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: { languages: METHODOLOGY_LANGUAGES },
    },
    {
      url: `${BASE}/es/potencial-de-tu-hijo`,
      lastModified: '2026-10-02',
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      alternates: { languages: POTENTIAL_LANGUAGES },
    },
    { url: `${BASE}/es/evaluacion-de-personalidad`, lastModified: '2026-10-10', changeFrequency: 'monthly' as const, priority: 0.9, alternates: PERSONALITY_ALTERNATES },
    { url: `${BASE}/es/evaluacion-academica`, lastModified: '2026-12-23', changeFrequency: 'monthly' as const, priority: 0.9, alternates: ACADEMIC_ALTERNATES },
    { url: `${BASE}/es/informe-de-ejemplo-personalidad`, lastModified: '2026-10-13', changeFrequency: 'monthly' as const, priority: 0.8, alternates: PERSONALITY_SAMPLE_ALTERNATES },
    {
      url: `${BASE}${SAMPLE_REPORT_PATHS.es}`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: SAMPLE_REPORT_ALTERNATES,
    },
    ...BLOG_POSTS_ES.map((post) => ({ url: `${BASE}/es/blog/${post.slug}`, lastModified: post.dateModified ?? post.date, changeFrequency: 'monthly' as const, priority: 0.6, alternates: { languages: localePostLanguages('es', post) } })),
  ]

  const trPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/tr`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: { languages: { tr: `${BASE}/tr`, 'en-GB': BASE, es: `${BASE}/es`, fr: `${BASE}/fr`, ar: `${BASE}/ar`, ru: `${BASE}/ru`, zh: `${BASE}/zh`, 'x-default': BASE } },
    },
    {
      url: `${BASE}/tr/blog`,
      lastModified: latestTR,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
      alternates: { languages: { tr: `${BASE}/tr/blog`, 'en-GB': `${BASE}/blog`, es: `${BASE}/es/blog`, fr: `${BASE}/fr/blog`, ar: `${BASE}/ar/blog`, ru: `${BASE}/ru/blog`, zh: `${BASE}/zh/blog`, 'x-default': `${BASE}/blog` } },
    },
    {
      url: `${BASE}/tr/hakkimizda`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: { languages: ABOUT_LANGUAGES },
    },
    {
      url: `${BASE}/tr/metodoloji`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: { languages: METHODOLOGY_LANGUAGES },
    },
    {
      url: `${BASE}/tr/cocugunuzun-potansiyeli`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      alternates: { languages: POTENTIAL_LANGUAGES },
    },
    { url: `${BASE}/tr/kisilik-degerlendirmesi`, lastModified: '2026-12-23', changeFrequency: 'monthly' as const, priority: 0.9, alternates: PERSONALITY_ALTERNATES },
    { url: `${BASE}/tr/akademik-degerlendirme`, lastModified: '2026-12-23', changeFrequency: 'monthly' as const, priority: 0.9, alternates: ACADEMIC_ALTERNATES },
    { url: `${BASE}/tr/kisilik-ornek-rapor`, lastModified: '2026-10-13', changeFrequency: 'monthly' as const, priority: 0.8, alternates: PERSONALITY_SAMPLE_ALTERNATES },
    { url: `${BASE}/tr/staj`, lastModified: '2026-11-10', changeFrequency: 'monthly' as const, priority: 0.8 },
    {
      url: `${BASE}${SAMPLE_REPORT_PATHS.tr}`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: SAMPLE_REPORT_ALTERNATES,
    },
    ...BLOG_POSTS_TR.map((post) => ({ url: `${BASE}/tr/blog/${post.slug}`, lastModified: post.dateModified ?? post.date, changeFrequency: 'monthly' as const, priority: 0.6, alternates: { languages: localePostLanguages('tr', post) } })),
  ]

  const frPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/fr`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: { languages: { fr: `${BASE}/fr`, 'en-GB': BASE, es: `${BASE}/es`, tr: `${BASE}/tr`, ar: `${BASE}/ar`, ru: `${BASE}/ru`, zh: `${BASE}/zh`, 'x-default': BASE } },
    },
    {
      url: `${BASE}/fr/blog`,
      lastModified: latestFR,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
      alternates: { languages: { fr: `${BASE}/fr/blog`, 'en-GB': `${BASE}/blog`, es: `${BASE}/es/blog`, tr: `${BASE}/tr/blog`, ar: `${BASE}/ar/blog`, ru: `${BASE}/ru/blog`, zh: `${BASE}/zh/blog`, 'x-default': `${BASE}/blog` } },
    },
    {
      url: `${BASE}/fr/a-propos`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: { languages: ABOUT_LANGUAGES },
    },
    {
      url: `${BASE}/fr/methodologie`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: { languages: METHODOLOGY_LANGUAGES },
    },
    {
      url: `${BASE}/fr/potentiel-de-votre-enfant`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      alternates: { languages: POTENTIAL_LANGUAGES },
    },
    { url: `${BASE}/fr/evaluation-de-personnalite`, lastModified: '2026-10-10', changeFrequency: 'monthly' as const, priority: 0.9, alternates: PERSONALITY_ALTERNATES },
    { url: `${BASE}/fr/evaluation-academique`, lastModified: '2026-12-23', changeFrequency: 'monthly' as const, priority: 0.9, alternates: ACADEMIC_ALTERNATES },
    { url: `${BASE}/fr/exemple-rapport-personnalite`, lastModified: '2026-10-13', changeFrequency: 'monthly' as const, priority: 0.8, alternates: PERSONALITY_SAMPLE_ALTERNATES },
    {
      url: `${BASE}${SAMPLE_REPORT_PATHS.fr}`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: SAMPLE_REPORT_ALTERNATES,
    },
    ...BLOG_POSTS_FR.map((post) => ({ url: `${BASE}/fr/blog/${post.slug}`, lastModified: post.dateModified ?? post.date, changeFrequency: 'monthly' as const, priority: 0.6, alternates: { languages: localePostLanguages('fr', post) } })),
  ]

  const arPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/ar`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: { languages: { ar: `${BASE}/ar`, 'en-GB': BASE, es: `${BASE}/es`, tr: `${BASE}/tr`, fr: `${BASE}/fr`, ru: `${BASE}/ru`, zh: `${BASE}/zh`, 'x-default': BASE } },
    },
    {
      url: `${BASE}/ar/blog`,
      lastModified: latestAR,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
      alternates: { languages: { ar: `${BASE}/ar/blog`, 'en-GB': `${BASE}/blog`, es: `${BASE}/es/blog`, tr: `${BASE}/tr/blog`, fr: `${BASE}/fr/blog`, ru: `${BASE}/ru/blog`, zh: `${BASE}/zh/blog`, 'x-default': `${BASE}/blog` } },
    },
    {
      url: `${BASE}/ar/hawlana`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: { languages: ABOUT_LANGUAGES },
    },
    {
      url: `${BASE}/ar/manhajiyya`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: { languages: METHODOLOGY_LANGUAGES },
    },
    {
      url: `${BASE}/ar/imkaniyat-tiflik`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      alternates: { languages: POTENTIAL_LANGUAGES },
    },
    { url: `${BASE}/ar/taqyim-al-shakhsiya`, lastModified: '2026-10-10', changeFrequency: 'monthly' as const, priority: 0.9, alternates: PERSONALITY_ALTERNATES },
    { url: `${BASE}/ar/taqyim-acadimi`, lastModified: '2026-12-23', changeFrequency: 'monthly' as const, priority: 0.9, alternates: ACADEMIC_ALTERNATES },
    { url: `${BASE}/ar/namudhaj-taqrir-shakhsiya`, lastModified: '2026-10-13', changeFrequency: 'monthly' as const, priority: 0.8, alternates: PERSONALITY_SAMPLE_ALTERNATES },
    {
      url: `${BASE}${SAMPLE_REPORT_PATHS.ar}`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: SAMPLE_REPORT_ALTERNATES,
    },
    ...BLOG_POSTS_AR.map((post) => ({ url: `${BASE}/ar/blog/${post.slug}`, lastModified: post.dateModified ?? post.date, changeFrequency: 'monthly' as const, priority: 0.6, alternates: { languages: localePostLanguages('ar', post) } })),
  ]

  const ruPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/ru`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: { languages: { ru: `${BASE}/ru`, 'en-GB': BASE, es: `${BASE}/es`, tr: `${BASE}/tr`, fr: `${BASE}/fr`, ar: `${BASE}/ar`, zh: `${BASE}/zh`, 'x-default': BASE } },
    },
    {
      url: `${BASE}/ru/blog`,
      lastModified: latestRU,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
      alternates: { languages: { ru: `${BASE}/ru/blog`, 'en-GB': `${BASE}/blog`, es: `${BASE}/es/blog`, tr: `${BASE}/tr/blog`, fr: `${BASE}/fr/blog`, ar: `${BASE}/ar/blog`, zh: `${BASE}/zh/blog`, 'x-default': `${BASE}/blog` } },
    },
    {
      url: `${BASE}/ru/o-nas`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: { languages: ABOUT_LANGUAGES },
    },
    {
      url: `${BASE}/ru/metodologiya`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: { languages: METHODOLOGY_LANGUAGES },
    },
    {
      url: `${BASE}/ru/potentsial-vashego-rebyonka`,
      lastModified: '2026-10-02',
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      alternates: { languages: POTENTIAL_LANGUAGES },
    },
    { url: `${BASE}/ru/otsenka-lichnosti`, lastModified: '2026-10-10', changeFrequency: 'monthly' as const, priority: 0.9, alternates: PERSONALITY_ALTERNATES },
    { url: `${BASE}/ru/akademicheskaya-otsenka`, lastModified: '2026-12-23', changeFrequency: 'monthly' as const, priority: 0.9, alternates: ACADEMIC_ALTERNATES },
    { url: `${BASE}/ru/primer-otcheta-lichnosti`, lastModified: '2026-10-13', changeFrequency: 'monthly' as const, priority: 0.8, alternates: PERSONALITY_SAMPLE_ALTERNATES },
    {
      url: `${BASE}${SAMPLE_REPORT_PATHS.ru}`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: SAMPLE_REPORT_ALTERNATES,
    },
    ...BLOG_POSTS_RU.map((post) => ({ url: `${BASE}/ru/blog/${post.slug}`, lastModified: post.dateModified ?? post.date, changeFrequency: 'monthly' as const, priority: 0.6, alternates: { languages: localePostLanguages('ru', post) } })),
  ]

  const zhPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/zh`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: { languages: { zh: `${BASE}/zh`, 'en-GB': BASE, es: `${BASE}/es`, tr: `${BASE}/tr`, fr: `${BASE}/fr`, ar: `${BASE}/ar`, ru: `${BASE}/ru`, 'x-default': BASE } },
    },
    {
      url: `${BASE}/zh/blog`,
      lastModified: latestZH,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
      alternates: { languages: { zh: `${BASE}/zh/blog`, 'en-GB': `${BASE}/blog`, es: `${BASE}/es/blog`, tr: `${BASE}/tr/blog`, fr: `${BASE}/fr/blog`, ar: `${BASE}/ar/blog`, ru: `${BASE}/ru/blog`, 'x-default': `${BASE}/blog` } },
    },
    {
      url: `${BASE}/zh/guanyu-women`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: { languages: ABOUT_LANGUAGES },
    },
    {
      url: `${BASE}/zh/fangfalun`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: { languages: METHODOLOGY_LANGUAGES },
    },
    {
      url: `${BASE}/zh/haizi-de-qianli`,
      lastModified: '2026-10-02',
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      alternates: { languages: POTENTIAL_LANGUAGES },
    },
    { url: `${BASE}/zh/xingge-pinggu`, lastModified: '2026-10-10', changeFrequency: 'monthly' as const, priority: 0.9, alternates: PERSONALITY_ALTERNATES },
    { url: `${BASE}/zh/xueshu-pinggu`, lastModified: '2026-12-23', changeFrequency: 'monthly' as const, priority: 0.9, alternates: ACADEMIC_ALTERNATES },
    { url: `${BASE}/zh/xingge-yangben-baogao`, lastModified: '2026-10-13', changeFrequency: 'monthly' as const, priority: 0.8, alternates: PERSONALITY_SAMPLE_ALTERNATES },
    {
      url: `${BASE}${SAMPLE_REPORT_PATHS.zh}`,
      lastModified: '2026-12-23',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: SAMPLE_REPORT_ALTERNATES,
    },
    ...BLOG_POSTS_ZH.map((post) => ({ url: `${BASE}/zh/blog/${post.slug}`, lastModified: post.dateModified ?? post.date, changeFrequency: 'monthly' as const, priority: 0.6, alternates: { languages: localePostLanguages('zh', post) } })),
  ]

  // Tag pages are excluded from the sitemap: all have robots noindex and many
  // locale/tag combinations have zero posts (returning 404). Including noindex
  // pages in the sitemap creates a signal conflict that inflates GSC coverage errors.

  return [...staticPages, ...subjectPages, ...blogPages, ...esPages, ...trPages, ...frPages, ...arPages, ...ruPages, ...zhPages]
}
