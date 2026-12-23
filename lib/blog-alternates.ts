import { BLOG_POSTS } from '@/app/blog/posts'
import { BLOG_POSTS_ES } from '@/app/blog/posts-es'
import { BLOG_POSTS_TR } from '@/app/blog/posts-tr'
import { BLOG_POSTS_FR } from '@/app/blog/posts-fr'
import { BLOG_POSTS_AR } from '@/app/blog/posts-ar'
import { BLOG_POSTS_RU } from '@/app/blog/posts-ru'
import { BLOG_POSTS_ZH } from '@/app/blog/posts-zh'

const BASE = 'https://eduentry.com'

export type BlogLocale = 'es' | 'tr' | 'fr' | 'ar' | 'ru' | 'zh'

// English posts that next.config.ts redirects elsewhere: keep them out of the sitemap and hreflang
export const REDIRECTED_EN_SLUGS = new Set([
  'australia-oc-test-guide',
  'business-work-experience-high-school-uk',
  'business-work-experience-year-12',
  'early-internship-child-development-career',
  'oecd-teenage-part-time-work-benefits',
  'oecd-teenage-work-experience-career-outcomes',
])

const enPosts = new Map(BLOG_POSTS.filter((p) => !REDIRECTED_EN_SLUGS.has(p.slug)).map((p) => [p.slug, p]))

const LOCALE_POSTS: Record<BlogLocale, { slug: string; contentSlug?: string }[]> = {
  es: BLOG_POSTS_ES,
  tr: BLOG_POSTS_TR,
  fr: BLOG_POSTS_FR,
  ar: BLOG_POSTS_AR,
  ru: BLOG_POSTS_RU,
  zh: BLOG_POSTS_ZH,
}
const LOCALES = Object.keys(LOCALE_POSTS) as BlogLocale[]

const slugByContentSlug = Object.fromEntries(
  LOCALES.map((l) => [l, new Map(LOCALE_POSTS[l].filter((p) => p.contentSlug).map((p) => [p.contentSlug!, p.slug]))]),
) as Record<BlogLocale, Map<string, string>>

const COUNTRY_LANG: Record<string, string> = {
  'netherlands-': 'en-NL',
  'uae-':         'en-AE',
  'canada-':      'en-CA',
  'australia-':   'en-AU',
  'singapore-':   'en-SG',
}

const TAG_LANG: Array<[string[], string]> = [
  [['UAE', 'Dubai', 'Abu Dhabi', 'ADEK', 'KHDA'], 'en-AE'],
  [['Netherlands', 'Cito', 'VWO'], 'en-NL'],
  [['Canada', 'Ontario', 'IPRC'], 'en-CA'],
  [['Australia', 'NSW', 'NAPLAN', 'ACER'], 'en-AU'],
  [['Singapore', 'GEP'], 'en-SG'],
]

function getCountryLang(slug: string, tags: string[]): string | undefined {
  const byPrefix = Object.entries(COUNTRY_LANG).find(([prefix]) => slug.startsWith(prefix))
  return byPrefix?.[1] ?? TAG_LANG.find(([set]) => tags.some((t) => set.includes(t)))?.[1]
}

/**
 * hreflang links for one article. All translations of an article share a content slug (the English
 * slug), so each page in the set gets the same links and they always point back at each other.
 */
function languagesFor(contentSlug: string): Record<string, string> {
  const langs: Record<string, string> = {}
  const en = enPosts.get(contentSlug)
  if (en) {
    const url = `${BASE}/blog/${contentSlug}`
    langs['en-GB'] = url
    langs['x-default'] = url
    const country = getCountryLang(contentSlug, en.tags)
    if (country) langs[country] = url
  }
  for (const l of LOCALES) {
    const slug = slugByContentSlug[l].get(contentSlug)
    if (slug) langs[l] = `${BASE}/${l}/blog/${slug}`
  }
  return langs
}

export function englishPostLanguages(slug: string): Record<string, string> {
  return languagesFor(slug)
}

export function localePostLanguages(locale: BlogLocale, post: { slug: string; contentSlug?: string }): Record<string, string> {
  const url = `${BASE}/${locale}/blog/${post.slug}`
  const langs = post.contentSlug ? languagesFor(post.contentSlug) : {}
  // No translations: the page stands alone and is its own default
  return Object.keys(langs).length > 1 ? { ...langs, [locale]: url } : { [locale]: url, 'x-default': url }
}
