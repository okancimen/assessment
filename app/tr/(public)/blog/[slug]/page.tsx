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
import { BLOG_POSTS_TR, getTurkishPostBySlug } from '@/app/blog/posts-tr'
import { getTurkishBlogContent } from '@/app/blog/content-tr'
import { BLOG_POSTS_ES } from '@/app/blog/posts-es'
import { BLOG_POSTS_FR } from '@/app/blog/posts-fr'
import { BLOG_POSTS_AR } from '@/app/blog/posts-ar'
import { BLOG_POSTS_RU } from '@/app/blog/posts-ru'
import { BLOG_POSTS_ZH } from '@/app/blog/posts-zh'
import { BLOG_POSTS } from '@/app/blog/posts'

const esByContentSlug = new Map(BLOG_POSTS_ES.filter(p => p.contentSlug).map(p => [p.contentSlug!, p.slug]))
const frByContentSlug = new Map(BLOG_POSTS_FR.filter(p => p.contentSlug).map(p => [p.contentSlug!, p.slug]))
const arByContentSlug = new Map(BLOG_POSTS_AR.filter(p => p.contentSlug).map(p => [p.contentSlug!, p.slug]))
const ruByContentSlug = new Map(BLOG_POSTS_RU.filter(p => p.contentSlug).map(p => [p.contentSlug!, p.slug]))
const zhByContentSlug = new Map(BLOG_POSTS_ZH.filter(p => p.contentSlug).map(p => [p.contentSlug!, p.slug]))
const enSlugs = new Set(BLOG_POSTS.map(p => p.slug))

const BASE_URL = 'https://eduentry.com'

export function generateStaticParams() {
  return BLOG_POSTS_TR.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getTurkishPostBySlug(slug)
  if (!post) return {}
  const url = `${BASE_URL}/tr/blog/${slug}`
  // Some Turkish posts reuse a contentSlug that has no English page
  const enSlug = post.contentSlug && enSlugs.has(post.contentSlug) ? post.contentSlug : undefined
  return {
    title: brandedTitle(post.shortTitle),
    description: metaDescription(post.description),
    keywords: post.tags,
    alternates: {
      canonical: url,
      languages: {
        tr: url,
        ...(enSlug ? { 'en-GB': `${BASE_URL}/blog/${enSlug}` } : {}),
        ...(enSlug && esByContentSlug.has(enSlug) ? { es: `${BASE_URL}/es/blog/${esByContentSlug.get(enSlug)}` } : {}),
        ...(enSlug && frByContentSlug.has(enSlug) ? { fr: `${BASE_URL}/fr/blog/${frByContentSlug.get(enSlug)}` } : {}),
        ...(enSlug && arByContentSlug.has(enSlug) ? { ar: `${BASE_URL}/ar/blog/${arByContentSlug.get(enSlug)}` } : {}),
        ...(enSlug && ruByContentSlug.has(enSlug) ? { ru: `${BASE_URL}/ru/blog/${ruByContentSlug.get(enSlug)}` } : {}),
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
      locale: 'tr_TR',
      alternateLocale: ['en_GB'],
      images: [{ url: `${BASE_URL}/tr/blog/${slug}/opengraph-image`, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [`${BASE_URL}/tr/blog/${slug}/opengraph-image`],
    },
  }
}

export default async function TRBlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getTurkishPostBySlug(slug)
  if (!post) notFound()

  const url = `${BASE_URL}/tr/blog/${slug}`

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${BASE_URL}/tr` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/tr/blog` },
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
    inLanguage: 'tr',
    author: AUTHOR_SCHEMA,
    image: { '@type': 'ImageObject', url: `${BASE_URL}/tr/blog/${slug}/opengraph-image`, width: 1200, height: 630 },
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

  const related = getRelatedFromPosts(BLOG_POSTS_TR, post, 5)

  return (
    <main lang="tr" className="max-w-3xl mx-auto px-6 py-16">
      <BlogStickyCta href={post.cta?.href ?? '/tr/akademik-degerlendirme'} label={post.cta?.label ?? 'Ücretsiz değerlendirmeyi başlat'} note="Ücretsiz · hesap gerekmez" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      {howToSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />}

      <nav className="text-sm text-[#6e6e73] mb-8">
        <Link href="/tr" className="hover:text-[#1d1d1f]">Ana Sayfa</Link>
        <span className="mx-2">›</span>
        <Link href="/tr/blog" className="hover:text-[#1d1d1f]">Blog</Link>
        <span className="mx-2">›</span>
        <span className="text-[#1d1d1f]">{post.shortTitle}</span>
      </nav>

      <BlogLocaleLinks currentLocale="tr" enSlug={post.contentSlug} />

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
            {new Date(post.date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
          </time>
          <span>·</span>
          <span>{post.readTime}</span>
          <span>·</span>
          <AuthorName />
        </div>
      </div>

      {post.tldr && (
        <div className="mb-10 border-l-4 border-indigo-400 bg-indigo-50 rounded-r-xl px-5 py-4">
          <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1">Kısa yanıt</p>
          <p className="text-sm text-gray-700 leading-relaxed">{post.tldr}</p>
        </div>
      )}

      <div className="my-8 rounded-2xl bg-indigo-600 p-6 flex flex-col sm:flex-row items-center gap-4 justify-between not-prose">
        <div>
          <p className="text-white font-bold text-lg mb-1">Çocuğunuzun uluslararası standartlarda nerede olduğunu görün</p>
          <p className="text-indigo-200 text-sm">Ücretsiz adaptif değerlendirme · hesap gerekmez · ~10 dakika</p>
        </div>
        <CtaLink href="/tr/akademik-degerlendirme" label={`tr_blog_mid_cta_${slug}`} className="shrink-0 bg-white text-indigo-600 font-semibold px-5 py-2.5 rounded-xl hover:bg-indigo-50 transition-colors text-sm whitespace-nowrap">
          Ücretsiz değerlendirmeyi başlat →
        </CtaLink>
      </div>

      <article className="prose prose-gray max-w-none space-y-12">
        {getTurkishBlogContent(post.contentSlug ?? slug)}
      </article>
      <AuthorBox locale="tr" />

      {/* Internal service links */}
      <section className="mt-12 border border-[#d2d2d7] rounded-2xl p-6 bg-[#f5f5f7]/50">
        <p className="text-xs font-semibold text-[#6e6e73] uppercase tracking-wider mb-4">Eduentry&apos;den</p>
        <div className="space-y-4">
          {[
            { href: 'https://eduentry.ai/tr', title: 'Staj Hazırlık Değerlendirmesi', desc: '14 yaş üstü lise öğrencileri için ücretsiz 34 soruluk adaptif test. Kişiselleştirilmiş rapor ve yapay zeka kariyer içgörüleri.' },
            { href: '/tr/metodoloji', title: 'Değerlendirme Metodolojimiz', desc: 'PISA, GCSE ve CAT4 ile aynı 100 puanlık ölçekte adaptif IRT puanlaması.' },
            { href: '/tr', title: 'Akademik Değerlendirme', desc: 'Matematikten İngilizceye, sözlü akıldan sayısal akıla — 6-17 yaş arası için ücretsiz adaptif test.' },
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

      <RelatedPostsGrid posts={related} basePath="/tr/blog" heading="İlgili yazılar" />

      <section className="mt-16 mb-8 bg-[#4F46E5] rounded-2xl p-12 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">{post.cta?.heading ?? 'Staj hazırlığını keşfet'}</h2>
        <p className="text-indigo-100 mb-8">{post.cta?.body ?? '14 yaş üstü lise öğrencileri için ücretsiz uyarlanabilir değerlendirme.'}</p>
        <CtaLink
          href={post.cta?.href ?? 'https://eduentry.ai/tr'}
          label="locale_cta_tr"
          className="inline-block bg-white text-[#4F46E5] px-8 py-4 rounded-xl font-semibold hover:bg-[#eef2ff] transition-colors text-lg"
        >
          {post.cta?.label ?? 'Ücretsiz değerlendirmeyi başlat'}
        </CtaLink>
      </section>
    </main>
  )
}
