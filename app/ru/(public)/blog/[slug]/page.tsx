import type { Metadata } from 'next'
import { brandedTitle, metaDescription } from '@/lib/seo'
import Link from 'next/link'
import CtaLink from '@/components/ui/CtaLink'
import BlogLocaleLinks from '@/components/blog/BlogLocaleLinks'
import BlogStickyCta from '@/components/blog/BlogStickyCta'
import { AUTHOR_SCHEMA, AuthorBox, AuthorName } from '@/components/blog/Author'
import { RelatedPostsGrid } from '@/components/blog/RelatedPostsGrid'
import { getRelatedFromPosts } from '@/lib/related-posts'
import { notFound } from 'next/navigation'
import { BLOG_POSTS_RU, getRussianPostBySlug } from '@/app/blog/posts-ru'
import { getRussianBlogContent } from '@/app/blog/content-ru'
import { BLOG_POSTS_TR } from '@/app/blog/posts-tr'
import { BLOG_POSTS_ES } from '@/app/blog/posts-es'
import { BLOG_POSTS_FR } from '@/app/blog/posts-fr'
import { BLOG_POSTS_AR } from '@/app/blog/posts-ar'
import { BLOG_POSTS_ZH } from '@/app/blog/posts-zh'

const trByContentSlug = new Map(BLOG_POSTS_TR.filter(p => p.contentSlug).map(p => [p.contentSlug!, p.slug]))
const esByContentSlug = new Map(BLOG_POSTS_ES.filter(p => p.contentSlug).map(p => [p.contentSlug!, p.slug]))
const frByContentSlug = new Map(BLOG_POSTS_FR.filter(p => p.contentSlug).map(p => [p.contentSlug!, p.slug]))
const arByContentSlug = new Map(BLOG_POSTS_AR.filter(p => p.contentSlug).map(p => [p.contentSlug!, p.slug]))
const zhByContentSlug = new Map(BLOG_POSTS_ZH.filter(p => p.contentSlug).map(p => [p.contentSlug!, p.slug]))

const BASE_URL = 'https://eduentry.com'

export function generateStaticParams() {
  return BLOG_POSTS_RU.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getRussianPostBySlug(slug)
  if (!post) return {}
  const url = `${BASE_URL}/ru/blog/${slug}`
  const enSlug = post.contentSlug
  return {
    title: brandedTitle(post.shortTitle),
    description: metaDescription(post.description),
    keywords: post.tags,
    alternates: {
      canonical: url,
      languages: {
        ru: url,
        ...(enSlug ? { 'en-GB': `${BASE_URL}/blog/${enSlug}` } : {}),
        ...(enSlug && trByContentSlug.has(enSlug) ? { tr: `${BASE_URL}/tr/blog/${trByContentSlug.get(enSlug)}` } : {}),
        ...(enSlug && esByContentSlug.has(enSlug) ? { es: `${BASE_URL}/es/blog/${esByContentSlug.get(enSlug)}` } : {}),
        ...(enSlug && frByContentSlug.has(enSlug) ? { fr: `${BASE_URL}/fr/blog/${frByContentSlug.get(enSlug)}` } : {}),
        ...(enSlug && arByContentSlug.has(enSlug) ? { ar: `${BASE_URL}/ar/blog/${arByContentSlug.get(enSlug)}` } : {}),
        ...(enSlug && zhByContentSlug.has(enSlug) ? { zh: `${BASE_URL}/zh/blog/${zhByContentSlug.get(enSlug)}` } : {}),
        'x-default': enSlug ? `${BASE_URL}/blog/${enSlug}` : url,
      },
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
      modifiedTime: post.dateModified ?? post.date,
      locale: 'ru_RU',
      alternateLocale: ['en_GB'],
      images: [{ url: `${BASE_URL}/ru/blog/${slug}/opengraph-image`, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [`${BASE_URL}/ru/blog/${slug}/opengraph-image`],
    },
  }
}

export default async function RUBlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getRussianPostBySlug(slug)
  if (!post) notFound()

  const url = `${BASE_URL}/ru/blog/${slug}`

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Главная', item: `${BASE_URL}/ru` },
      { '@type': 'ListItem', position: 2, name: 'Блог', item: `${BASE_URL}/ru/blog` },
      { '@type': 'ListItem', position: 3, name: post.shortTitle, item: url },
    ],
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.description,
    keywords: post.tags.join(', '),
    datePublished: post.date,
    dateModified: post.dateModified ?? post.date,
    url,
    inLanguage: 'ru',
    author: AUTHOR_SCHEMA,
    image: { '@type': 'ImageObject', url: `${BASE_URL}/ru/blog/${slug}/opengraph-image`, width: 1200, height: 630 },
    wordCount: Math.round(Number(post.readTime?.match(/\d+/)?.[0] ?? 8) * 200),
    publisher: { '@id': 'https://eduentry.com/#organization' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    isPartOf: { '@type': 'WebSite', '@id': 'https://eduentry.com/#website' },
  }

  const faqSchema = post.faqs && post.faqs.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faqs.map(({ q, a }: { q: string; a: string }) => ({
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
        totalTime: `PT${post.readTime?.match(/\d+/)?.[0] ?? 8}M`,
        step: post.howToSteps.map((s: { name: string; text: string }, i: number) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: s.name,
          text: s.text,
        })),
      }
    : null

  const related = getRelatedFromPosts(BLOG_POSTS_RU, post, 5)

  return (
    <main lang="ru" className="max-w-3xl mx-auto px-6 py-16">
      <BlogStickyCta href={post.cta?.href ?? '/ru/akademicheskaya-otsenka'} label={post.cta?.label ?? 'Начать бесплатную оценку'} note="Бесплатно · без регистрации" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      {howToSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />}

      <nav className="text-sm text-[#6e6e73] mb-8">
        <Link href="/ru" className="hover:text-[#1d1d1f]">Главная</Link>
        <span className="mx-2">›</span>
        <Link href="/ru/blog" className="hover:text-[#1d1d1f]">Блог</Link>
        <span className="mx-2">›</span>
        <span className="text-[#1d1d1f]">{post.shortTitle}</span>
      </nav>

      <BlogLocaleLinks currentLocale="ru" enSlug={post.contentSlug} />

      <div className="mb-12">
        <div className="flex flex-wrap gap-2 mb-5">
          {post.tags.map((tag: string) => (
            <span key={tag} className="text-xs font-medium text-[#4F46E5] bg-[#eef2ff] rounded-full px-3 py-1">
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1d1d1f] mb-4 leading-tight">
          {post.title}
        </h1>
        <div className="flex items-center gap-3 text-sm text-[#6e6e73]">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}
          </time>
          <span>·</span>
          <span>{post.readTime}</span>
          <span>·</span>
          <AuthorName />
        </div>
      </div>

      {post.tldr && (
        <div className="mb-10 border-l-4 border-indigo-400 bg-indigo-50 rounded-r-xl px-5 py-4">
          <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1">Краткий ответ</p>
          <p className="text-sm text-gray-700 leading-relaxed">{post.tldr}</p>
        </div>
      )}

      <article className="prose prose-gray max-w-none space-y-12">
        {getRussianBlogContent(post.contentSlug ?? slug)}
      </article>
      <AuthorBox locale="ru" />

      {/* Internal service links */}
      <section className="mt-12 border border-[#d2d2d7] rounded-2xl p-6 bg-[#f5f5f7]/50">
        <p className="text-xs font-semibold text-[#6e6e73] uppercase tracking-wider mb-4">От Eduentry</p>
        <div className="space-y-4">
          {[
            { href: 'https://eduentry.ai/ru', title: 'Оценка готовности к стажировке', desc: 'Бесплатная адаптивная оценка из 34 вопросов для старшеклассников от 14 лет. Персонализированный отчёт и карьерные инсайты ИИ.' },
            { href: '/ru/metodologiya', title: 'Наша методология оценивания', desc: 'Адаптивное IRT-оценивание по той же 100-балльной шкале, что PISA, GCSE и CAT4.' },
            { href: '/ru', title: 'Академическая оценка', desc: 'От математики до английского, от вербального до невербального мышления — бесплатная адаптивная оценка для детей 6–17 лет.' },
          ].map((link) => (
            <a key={link.href} href={link.href} className="flex items-start gap-3 group">
              <svg className="w-4 h-4 text-[#4F46E5] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
              <div>
                <h3 className="text-sm font-semibold text-[#1d1d1f] group-hover:text-[#4F46E5] transition-colors">{link.title}</h3>
                <div className="text-xs text-[#6e6e73] mt-0.5">{link.desc}</div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <RelatedPostsGrid posts={related} basePath="/ru/blog" heading="Похожие статьи" />

      <section className="mt-16 mb-8 bg-[#4F46E5] rounded-2xl p-12 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">{post.cta?.heading ?? 'Узнай готовность к стажировке'}</h2>
        <p className="text-indigo-100 mb-8">{post.cta?.body ?? 'Бесплатная адаптивная оценка для старшеклассников от 14 лет.'}</p>
        <CtaLink
          href={post.cta?.href ?? 'https://eduentry.ai/ru'}
          label="locale_cta_ru"
          className="inline-block bg-white text-[#4F46E5] px-8 py-4 rounded-xl font-semibold hover:bg-[#eef2ff] transition-colors text-lg"
        >
          {post.cta?.label ?? 'Начать бесплатную оценку'}
        </CtaLink>
      </section>
    </main>
  )
}
