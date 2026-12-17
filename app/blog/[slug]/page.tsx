import type { Metadata } from 'next'
import { brandedTitle } from '@/lib/seo'
import { ELEVEN_PLUS_GUIDE_SLUGS, ElevenPlusClusterBox, NWEA_GIFTED_SLUGS, NweaGiftedClusterBox } from '@/app/grammar-schools/cluster'
import Link from 'next/link'
import { AUTHOR_SCHEMA, AuthorBox, AuthorName } from '@/components/blog/Author'
import { RelatedPostsGrid } from '@/components/blog/RelatedPostsGrid'
import { notFound, redirect } from 'next/navigation'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import CtaLink from '@/components/ui/CtaLink'
import BlogStickyCta from '@/components/blog/BlogStickyCta'
import { BLOG_POSTS, getPostBySlug, getRelatedPosts } from '../posts'
import { getBlogContent } from '../content'
import { BLOG_POSTS_TR } from '../posts-tr'
import { BLOG_POSTS_ES } from '../posts-es'
import { BLOG_POSTS_FR } from '../posts-fr'
import { BLOG_POSTS_AR } from '../posts-ar'
import { BLOG_POSTS_RU } from '../posts-ru'
import { BLOG_POSTS_ZH } from '../posts-zh'

const BASE_URL = 'https://eduentry.com'

const SERVICE_LINKS = [
  {
    tags: ['Internship', 'Work Experience', 'Career Development'],
    href: '/internship',
    title: 'Internship Readiness Assessment',
    desc: 'Free 34-question adaptive test for students aged 14–22. Discover your best-fit track (Tech, Business, Data, Marketing) and get a personalised readiness report.',
  },
  {
    tags: ['11+', 'Verbal Reasoning', 'Non-Verbal Reasoning'],
    href: '/11-plus',
    title: 'Free 11+ Practice Assessment',
    desc: 'Adaptive 11+ test covering English, Maths, Verbal and Non-Verbal Reasoning. Standardised scores and percentile rankings.',
  },
  {
    tags: ['Grammar Schools', 'Entry Requirements'],
    href: '/grammar-schools',
    title: 'Grammar School Guides by Area',
    desc: 'Entry requirements, pass marks, and preparation guides for grammar schools across England.',
  },
  {
    tags: ['Standardised Testing', 'International Benchmarks', 'PISA', 'Scores', 'Percentile', 'Child Development', 'Future of Work', 'Automation', 'Financial Literacy'],
    href: '/methodology',
    title: 'Our Assessment Methodology',
    desc: 'Adaptive IRT scoring on the same 100-point scale used by PISA, GCSE, and CAT4.',
  },
  {
    tags: ['NWEA MAP', 'RIT Scores'],
    href: '/tools/nwea-rit-calculator',
    title: 'NWEA MAP RIT Score Calculator',
    desc: 'Enter your child\'s RIT score and grade to get a percentile ranking and gifted-programme cut-off comparison.',
  },
  {
    tags: ['NWEA MAP', 'RIT Scores', 'Gifted Testing', 'Gifted Programs', 'US Education', 'CogAT', 'MAP Growth'],
    href: '/tools/map-percentile-calculator',
    title: 'NWEA MAP Percentile Calculator',
    desc: 'Enter grade, subject and Fall RIT score to instantly see the percentile band and gifted-screening eligibility range. Based on NWEA 2020 norms.',
  },
  {
    tags: ['CogAT', 'Gifted Testing', 'Gifted Programs', 'US Education', 'MAP Growth'],
    href: '/tools/cogat-score-lookup',
    title: 'CogAT Score Percentile Lookup',
    desc: "Enter your child's Composite SAS to see the national percentile band and whether it meets gifted-programme thresholds. Based on CogAT age norms.",
  },
  {
    tags: ['CogAT', 'NWEA MAP', 'ISEE', 'SSAT', 'Gifted Testing', 'Netherlands', 'UAE', 'Canada', 'Australia'],
    href: '/subjects',
    title: 'Academic Subjects Covered',
    desc: 'English, Maths, Verbal Reasoning and Non-Verbal Reasoning — sample questions and what each subject tests.',
  },
  {
    tags: ['Character Strengths', 'Personality Assessment', 'VIA Strengths', 'Child Development', 'Wellbeing', 'Parent Guide'],
    href: '/personality-assessment',
    title: 'Free Child Personality Assessment',
    desc: "VIA-backed character strengths test for ages 6–20. Identifies Signature Strengths, Growth Areas, and AI-generated development activities in under 5 minutes. No account needed.",
  },
]

function getServiceLinks(tags: string[]) {
  return SERVICE_LINKS.filter((s) => s.tags.some((t) => tags.includes(t))).slice(0, 3)
}

const trByContentSlug = new Map(BLOG_POSTS_TR.filter(p => p.contentSlug).map(p => [p.contentSlug!, p.slug]))
const esByContentSlug = new Map(BLOG_POSTS_ES.filter(p => p.contentSlug).map(p => [p.contentSlug!, p.slug]))
const frByContentSlug = new Map(BLOG_POSTS_FR.filter(p => p.contentSlug).map(p => [p.contentSlug!, p.slug]))
const arByContentSlug = new Map(BLOG_POSTS_AR.filter(p => p.contentSlug).map(p => [p.contentSlug!, p.slug]))
const ruByContentSlug = new Map(BLOG_POSTS_RU.filter(p => p.contentSlug).map(p => [p.contentSlug!, p.slug]))
const zhByContentSlug = new Map(BLOG_POSTS_ZH.filter(p => p.contentSlug).map(p => [p.contentSlug!, p.slug]))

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

function getCountryLang(slug: string, tags?: string[]): string | null {
  for (const [prefix, lang] of Object.entries(COUNTRY_LANG)) {
    if (slug.startsWith(prefix)) return lang
  }
  if (tags) {
    for (const [tagSet, lang] of TAG_LANG) {
      if (tags.some(t => tagSet.includes(t))) return lang
    }
  }
  return null
}

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  const url = `${BASE_URL}/blog/${slug}`
  return {
    title: brandedTitle(post.shortTitle),
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: url,
      types: { 'application/rss+xml': `${BASE_URL}/blog/feed.xml`, 'application/feed+json': `${BASE_URL}/blog/feed.json` },
      languages: {
        'en-GB': url,
        ...(trByContentSlug.has(slug) ? { tr: `${BASE_URL}/tr/blog/${trByContentSlug.get(slug)}` } : {}),
        ...(esByContentSlug.has(slug) ? { es: `${BASE_URL}/es/blog/${esByContentSlug.get(slug)}` } : {}),
        ...(frByContentSlug.has(slug) ? { fr: `${BASE_URL}/fr/blog/${frByContentSlug.get(slug)}` } : {}),
        ...(arByContentSlug.has(slug) ? { ar: `${BASE_URL}/ar/blog/${arByContentSlug.get(slug)}` } : {}),
        ...(ruByContentSlug.has(slug) ? { ru: `${BASE_URL}/ru/blog/${ruByContentSlug.get(slug)}` } : {}),
        ...(zhByContentSlug.has(slug) ? { zh: `${BASE_URL}/zh/blog/${zhByContentSlug.get(slug)}` } : {}),
        'x-default': url,
        ...(getCountryLang(slug, post.tags) ? { [getCountryLang(slug, post.tags)!]: url } : {}),
      },
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      type: 'article',
      title: post.shortTitle,
      description: post.description,
      url,
      publishedTime: post.date,
      modifiedTime: post.dateModified ?? post.date,
      authors: ['https://eduentry.com/about#ozlem-cimen'],
      images: [{ url: `/blog/${slug}/opengraph-image`, width: 1200, height: 630, alt: post.shortTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.shortTitle,
      description: post.description,
      images: [`/blog/${slug}/opengraph-image`],
    },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) {
    if (BLOG_POSTS_TR.some(p => p.slug === slug) || trByContentSlug.has(slug)) redirect(`/tr/blog/${trByContentSlug.get(slug) ?? slug}`)
    if (BLOG_POSTS_ES.some(p => p.slug === slug) || esByContentSlug.has(slug)) redirect(`/es/blog/${esByContentSlug.get(slug) ?? slug}`)
    if (BLOG_POSTS_FR.some(p => p.slug === slug) || frByContentSlug.has(slug)) redirect(`/fr/blog/${frByContentSlug.get(slug) ?? slug}`)
    if (BLOG_POSTS_AR.some(p => p.slug === slug) || arByContentSlug.has(slug)) redirect(`/ar/blog/${arByContentSlug.get(slug) ?? slug}`)
    if (BLOG_POSTS_RU.some(p => p.slug === slug) || ruByContentSlug.has(slug)) redirect(`/ru/blog/${ruByContentSlug.get(slug) ?? slug}`)
    if (BLOG_POSTS_ZH.some(p => p.slug === slug) || zhByContentSlug.has(slug)) redirect(`/zh/blog/${zhByContentSlug.get(slug) ?? slug}`)
    notFound()
  }

  const url = `${BASE_URL}/blog/${slug}`

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: post.shortTitle, item: url },
    ],
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    alternativeHeadline: post.shortTitle,
    description: post.description,
    abstract: post.tldr ?? post.description,
    keywords: post.tags.join(', '),
    datePublished: post.date,
    dateModified: post.dateModified ?? post.date,
    url,
    image: { '@type': 'ImageObject', url: `${BASE_URL}/blog/${slug}/opengraph-image`, width: 1200, height: 630 },
    author: AUTHOR_SCHEMA,
    publisher: {
      '@id': 'https://eduentry.com/#organization',
      '@type': 'Organization',
      name: 'Eduentry',
      logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.png`, width: 512, height: 512 },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    isPartOf: { '@type': 'WebSite', '@id': 'https://eduentry.com/#website' },
    about: post.tags.map(tag => ({ '@type': 'Thing', name: tag })),
    teaches: post.tags,
    audience: { '@type': 'Audience', audienceType: 'Parents and school students' },
    educationalLevel: 'Primary and Secondary Education',
    license: 'https://creativecommons.org/licenses/by/4.0/',
    wordCount: Math.round((post.readTime?.match(/\d+/)?.[0] ?? 8) as number * 200),
    inLanguage: 'en',
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.blog-tldr'] },
  }

  const related = getRelatedPosts(slug)

  const faqSchema = post.faqs && post.faqs.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faqs.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      }
    : null

  const howToSchema = post.howToSteps && post.howToSteps.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.dateModified ?? post.date,
        totalTime: `PT${post.readTime?.match(/\d+/)?.[0] ?? 8}M`,
        step: post.howToSteps.map((s, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: s.name,
          text: s.text,
        })),
      }
    : null

  const reviewSchema = post.aggregateRating
    ? {
        '@context': 'https://schema.org',
        '@type': 'Product',
        '@id': `${url}#service`,
        name: post.shortTitle,
        description: post.description,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: post.aggregateRating.ratingValue.toString(),
          bestRating: '5',
          worstRating: '1',
          reviewCount: post.aggregateRating.reviewCount,
        },
      }
    : null

  // Dataset schema for posts that are primarily reference-data tables.
  // Signals to LLMs and AI crawlers that this page is a citable data source.
  const DATASET_POSTS: Record<string, { name: string; description: string; keywords: string[]; url: string }> = {
    'nwea-map-percentile-chart-2026': {
      name: 'NWEA MAP RIT Percentile Norms — Fall 2026 (K–10)',
      description: 'Grade-by-grade NWEA MAP Growth RIT score benchmarks for Math and Reading, Fall 2026. Percentile cut-offs at 25th, 50th, 75th, and 90th for grades K–10 based on NWEA 2020 national norms.',
      keywords: ['NWEA MAP', 'RIT score', 'percentile', 'MAP Growth norms', 'gifted screening', 'K-10 benchmarks'],
      url: `${BASE_URL}/api/data/map-norms`,
    },
    'cat4-scores-by-age-2026': {
      name: 'CAT4 Standard Age Score (SAS) Norms — 2026',
      description: 'CAT4 SAS to stanine to percentile lookup table, age-normalised. Covers all stanine bands (1–9), UAE and UK admissions thresholds, and four-battery breakdowns for Verbal, Quantitative, Non-Verbal, and Spatial Reasoning.',
      keywords: ['CAT4', 'SAS score', 'stanine', 'percentile', 'GL Assessment', 'UAE gifted', 'UK schools'],
      url: `${BASE_URL}/api/data/cat4-norms`,
    },
    'cogat-scores-explained': {
      name: 'CogAT Composite SAS Percentile Reference — 2026',
      description: 'CogAT Standard Age Score (SAS) to percentile conversion table (SD 16). Gifted programme thresholds for US school districts. SAS 100 = 50th percentile; SAS 125 = 95th percentile.',
      keywords: ['CogAT', 'SAS', 'percentile', 'gifted', 'standard age score', 'SD 16'],
      url: `${BASE_URL}/api/data/cogat-norms`,
    },
    'what-is-a-good-nwea-map-score': {
      name: 'NWEA MAP RIT Score Benchmarks by Grade — 2026',
      description: 'Grade-relative MAP RIT benchmarks (grades K–10) explaining what constitutes average, above average, and gifted-range scores for each grade level in Math and Reading.',
      keywords: ['NWEA MAP', 'good MAP score', 'RIT benchmark', 'grade level', 'gifted range'],
      url: `${BASE_URL}/api/data/map-norms`,
    },
    'nwea-map-scores-explained': {
      name: 'NWEA MAP RIT Score Interpretation Table — 2026',
      description: 'NWEA MAP RIT average scores by grade and percentile band for Math and Reading, with gifted programme cut-off context.',
      keywords: ['NWEA MAP scores', 'RIT score', 'MAP average', 'percentile chart', 'grade 3', 'grade 5', 'grade 8'],
      url: `${BASE_URL}/api/data/map-norms`,
    },
    'wisc-v-scores-explained': {
      name: 'WISC-V Full Scale IQ (FSIQ) Percentile Reference',
      description: 'WISC-V FSIQ score bands and percentile equivalents. Standard score (mean 100, SD 15) to classification: Average (90–109), High Average (110–119), Superior (120–129), Very Superior (130+).',
      keywords: ['WISC-V', 'FSIQ', 'IQ score', 'percentile', 'gifted', 'SD 15'],
      url: `${BASE_URL}/blog/wisc-v-scores-explained`,
    },
  }

  const definedTermSchema = post.definedTerm
    ? {
        '@context': 'https://schema.org',
        '@type': 'DefinedTerm',
        '@id': `${url}#term`,
        name: post.definedTerm,
        description: post.tldr ?? post.description,
        url,
        inDefinedTermSet: {
          '@type': 'DefinedTermSet',
          name: 'Educational Assessment Glossary — Eduentry',
          '@id': 'https://eduentry.com/blog#glossary',
        },
      }
    : null

  const datasetMeta = DATASET_POSTS[slug]
  const datasetSchema = datasetMeta
    ? {
        '@context': 'https://schema.org',
        '@type': 'Dataset',
        '@id': `${url}#dataset`,
        name: datasetMeta.name,
        description: datasetMeta.description,
        keywords: datasetMeta.keywords,
        url: datasetMeta.url,
        creator: { '@type': 'Organization', '@id': 'https://eduentry.com/#organization' },
        isPartOf: { '@type': 'BlogPosting', '@id': `${url}#article` },
        publisher: { '@id': 'https://eduentry.com/#organization' },
        dateModified: post.dateModified ?? post.date,
        license: 'https://creativecommons.org/licenses/by/4.0/',
        isAccessibleForFree: true,
      }
    : null

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      {howToSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />}
      {reviewSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }} />}
      {datasetSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }} />}
      {definedTermSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSchema) }} />}

      <PublicNav />

      <BlogStickyCta
        href={post.cta?.href ?? '/academic-assessment'}
        label={post.cta?.label ?? 'Start free assessment'}
        note="Free · no account needed"
      />

      <main className="max-w-3xl mx-auto px-6 py-16">
        <nav className="text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-gray-600">Home</Link>
          <span className="mx-2">›</span>
          <Link href="/blog" className="hover:text-gray-600">Blog</Link>
          <span className="mx-2">›</span>
          <span className="text-gray-700">{post.shortTitle}</span>
        </nav>

        {/* Header */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-2 mb-5">
            {post.tags.map((tag) => (
              <span key={tag} className="text-xs font-medium text-indigo-600 bg-indigo-50 rounded-full px-3 py-1">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center gap-3 text-sm text-gray-500 flex-wrap">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </time>
            {post.dateModified && post.dateModified !== post.date && (
              <>
                <span>·</span>
                <span className="text-green-700 font-medium">Updated <time dateTime={post.dateModified}>{new Date(post.dateModified).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</time></span>
              </>
            )}
            <span>·</span>
            <span>{post.readTime}</span>
            <span>·</span>
            <AuthorName />
          </div>
        </div>

        {/* Cross-locale links */}
        {(esByContentSlug.has(slug) || trByContentSlug.has(slug) || frByContentSlug.has(slug) || arByContentSlug.has(slug) || ruByContentSlug.has(slug) || zhByContentSlug.has(slug)) && (
          <div className="mb-10 flex items-center gap-2 text-xs text-gray-500 flex-wrap">
            <span>Also available in:</span>
            {[
              esByContentSlug.has(slug) && { href: `/es/blog/${esByContentSlug.get(slug)}`, flag: '🇪🇸', label: 'Español' },
              trByContentSlug.has(slug) && { href: `/tr/blog/${trByContentSlug.get(slug)}`, flag: '🇹🇷', label: 'Türkçe' },
              frByContentSlug.has(slug) && { href: `/fr/blog/${frByContentSlug.get(slug)}`, flag: '🇫🇷', label: 'Français' },
              arByContentSlug.has(slug) && { href: `/ar/blog/${arByContentSlug.get(slug)}`, flag: '🇸🇦', label: 'العربية' },
              ruByContentSlug.has(slug) && { href: `/ru/blog/${ruByContentSlug.get(slug)}`, flag: '🇷🇺', label: 'Русский' },
              zhByContentSlug.has(slug) && { href: `/zh/blog/${zhByContentSlug.get(slug)}`, flag: '🇨🇳', label: '中文' },
            ].filter(Boolean).map((loc, i, arr) => (
              <>
                {i > 0 && <span key={`sep-${i}`}>·</span>}
                <Link key={(loc as {href:string}).href} href={(loc as {href:string}).href} className="inline-flex items-center gap-1 text-indigo-500 hover:text-indigo-700 font-medium">
                  <span>{(loc as {flag:string}).flag}</span> {(loc as {label:string}).label}
                </Link>
              </>
            ))}
          </div>
        )}

        {post.tldr && (
          <div className="blog-tldr mb-10 border-l-4 border-indigo-400 bg-indigo-50 rounded-r-xl px-5 py-4">
            <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1">Quick answer</p>
            <p className="text-sm text-gray-700 leading-relaxed">{post.tldr}</p>
          </div>
        )}

        <div className="my-8 rounded-2xl bg-indigo-600 p-6 flex flex-col sm:flex-row items-center gap-4 justify-between not-prose">
          <div>
            <p className="text-white font-bold text-lg mb-1">See how your child compares internationally</p>
            <p className="text-indigo-200 text-sm">Free adaptive assessment · no account needed · results in ~10 min</p>
          </div>
          <CtaLink href="/academic-assessment" label={`blog_mid_cta_${slug}`} className="shrink-0 bg-white text-indigo-600 font-semibold px-5 py-2.5 rounded-xl hover:bg-indigo-50 transition-colors text-sm whitespace-nowrap">
            Start free assessment →
          </CtaLink>
        </div>

        <article className="prose prose-gray max-w-none space-y-12">
          {getBlogContent(slug)}
        </article>
        <AuthorBox locale="en" />

        {ELEVEN_PLUS_GUIDE_SLUGS.includes(slug) && <ElevenPlusClusterBox current={slug} />}
        {NWEA_GIFTED_SLUGS.includes(slug) && <NweaGiftedClusterBox current={slug} />}

        {/* Internal service links */}
        {(() => {
          const links = getServiceLinks(post.tags)
          if (!links.length) return null
          return (
            <section className="mt-12 border border-gray-100 rounded-2xl p-6 bg-gray-50/50">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">From Eduentry</p>
              <div className="space-y-4">
                {links.map((link) => (
                  <Link key={link.href} href={link.href} className="flex items-start gap-3 group">
                    <svg className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">{link.title}</h3>
                      <div className="text-xs text-gray-500 mt-0.5">{link.desc}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )
        })()}

        <RelatedPostsGrid posts={related} basePath="/blog" heading="Related articles" />

        {/* Cite this data — shown for reference/benchmark posts */}
        {post.tags.some(t => ['Percentile Chart', 'RIT Scores', 'SAS Score', 'CAT4', 'CogAT', 'MAP Growth', 'NWEA MAP'].includes(t)) && (
          <section className="mt-10 border border-gray-200 rounded-xl p-5 bg-gray-50/60">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Cite this data</p>
            <p className="text-xs text-gray-600 font-mono bg-white border border-gray-100 rounded-lg p-3 leading-relaxed select-all">
              Çimen, Ö. ({new Date(post.dateModified ?? post.date).getFullYear()}). <em>{post.title}</em>. Eduentry. {url}
            </p>
            <p className="text-xs text-gray-400 mt-2">Data reproduced for educational purposes. Original sources: NWEA 2020 National Norms Study; GL Assessment CAT4 Technical Manual.</p>
          </section>
        )}

        {/* CTA */}
        <section className="text-center bg-indigo-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">{post.cta?.heading ?? 'See what your child\'s report looks like'}</h2>
          <p className="text-indigo-100 mb-8">{post.cta?.body ?? 'View a sample report — standardised score, subject breakdown and personalised recommendations. No account needed.'}</p>
          <CtaLink href={post.cta?.href ?? '/sample-report'} label={`blog_cta_${slug}`} className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-indigo-50 transition-colors text-lg">
            {post.cta?.label ?? 'See a sample report'}
          </CtaLink>
        </section>
      </main>

      <PublicFooter />
    </div>
  )
}
