import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { cohortText } from './cohorts'
import { COHORT_ANSWER, FELLOWSHIP_I18N, FELLOWSHIP_LANGUAGES, type FellowshipLocale } from './fellowship-i18n'
import { fellowshipApplyPath, schoolApplyPath } from './paths'

const BASE_URL = 'https://eduentry.ai'
const BUTTON = { background: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)', boxShadow: '0 0 32px rgba(167,139,250,0.35)' }

const TRACK_STYLES = [
  { icon: '⬡', color: '#A78BFA', bg: 'rgba(167,139,250,0.08)', border: 'rgba(167,139,250,0.2)' },
  { icon: '◉', color: '#60A5FA', bg: 'rgba(96,165,250,0.08)', border: 'rgba(96,165,250,0.2)' },
  { icon: '◇', color: '#34D399', bg: 'rgba(52,211,153,0.08)', border: 'rgba(52,211,153,0.2)' },
  { icon: '◈', color: '#F59E0B', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)' },
]

export function fellowshipMetadata(locale: FellowshipLocale): Metadata {
  const { meta, ogLocale, schema } = FELLOWSHIP_I18N[locale]
  const url = FELLOWSHIP_LANGUAGES[locale]
  const image = `${BASE_URL}/opengraph-image`
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: { canonical: url, languages: FELLOWSHIP_LANGUAGES },
    robots: { index: true, follow: true },
    openGraph: {
      type: 'website',
      title: meta.title,
      description: meta.description,
      url,
      siteName: 'Eduentry.ai',
      locale: ogLocale,
      images: [{ url: image, width: 1200, height: 630, alt: schema.name }],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@eduentrycom',
      creator: '@eduentrycom',
      title: meta.title,
      description: meta.description,
      images: [image],
    },
  }
}

export default function FellowshipPageTemplate({ locale }: { locale: FellowshipLocale }) {
  const t = FELLOWSHIP_I18N[locale]
  const url = FELLOWSHIP_LANGUAGES[locale]
  const cohort = cohortText(locale)
  const faqs = t.faq.list.map(({ q, a }) => ({ q, a: a === COHORT_ANSWER ? cohort.faq : a }))
  const applyPath = fellowshipApplyPath(locale)
  const isRTL = locale === 'ar'
  // Letter spacing and monospace fonts break the joins between Arabic letters
  const wide = isRTL ? '' : 'font-mono tracking-widest'
  const eyebrow = `text-xs ${wide} text-[#A78BFA] mb-3`

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: t.schema.name,
    description: t.schema.description,
    url,
    provider: { '@type': 'Organization', name: 'Eduentry', url: BASE_URL },
    serviceType: t.schema.serviceType,
    areaServed: 'Worldwide',
    offers: [
      { '@type': 'Offer', name: t.schema.schoolOffer, availability: 'https://schema.org/InStock', priceSpecification: { '@type': 'UnitPriceSpecification', price: '1500', priceCurrency: 'USD', unitCode: 'MON' } },
      { '@type': 'Offer', name: t.schema.summerOffer, availability: 'https://schema.org/InStock', price: '4500', priceCurrency: 'USD' },
    ],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }

  const { labels } = t.programme

  return (
    <main className="flex-1 bg-black text-white" lang={locale} dir={isRTL ? 'rtl' : undefined}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="relative overflow-hidden min-h-screen flex flex-col justify-center px-6 pt-24 pb-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.25]"
          style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
        />
        <div className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full opacity-[0.12] blur-[140px]" style={{ background: '#A78BFA' }} />

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold ${wide} mb-10 border border-[#A78BFA]/50 bg-[#A78BFA]/[0.08] text-[#A78BFA]`}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] animate-pulse shrink-0" />
            <span>{cohort.badge} &nbsp;·&nbsp; {t.hero.places}</span>
          </div>

          <h1 className={`text-4xl sm:text-6xl font-bold mb-6 ${isRTL ? 'leading-[1.3]' : 'tracking-tight leading-[1.12]'}`}>
            {t.hero.h1[0]}<br />
            <span style={{ background: 'linear-gradient(135deg, #A78BFA 0%, #4141DD 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {t.hero.h1[1]}
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-4">
            {t.hero.intro[0]}<strong className="text-white">{t.hero.intro[1]}</strong>{t.hero.intro[2]}
          </p>
          <p className="text-sm text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">{t.hero.owner}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <Link href={applyPath} className="px-8 py-4 rounded-xl font-semibold text-black text-base transition-all hover:opacity-90 active:scale-[0.98]" style={BUTTON}>
              {t.hero.cta}
            </Link>
            <a href="#cohort" className="px-8 py-4 rounded-xl font-semibold text-white text-base border border-white/20 hover:bg-white/[0.06] transition-all">
              {t.hero.ctaSecondary}
            </a>
          </div>
          <p className="text-sm text-gray-400 mb-2">{t.hero.language}</p>
          <p className="mb-14 text-sm text-gray-400">
            {t.hero.school[0]}<Link href={schoolApplyPath(locale)} className="text-[#A78BFA] hover:underline">{t.hero.school[1]}</Link>{t.hero.school[2]} {cohort.deadline}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-white/60">
            <span className="text-xs text-white/50">{t.hero.trust.runBy}</span>
            <a href="https://mgnnetworks.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-medium hover:text-white/90 hover:underline transition-colors">
              <Image src="/logos/magenta-networks.png" alt="" width={28} height={28} className="rounded-sm opacity-90" />
              Magenta Networks
            </a>
            <span className="flex items-center gap-1.5"><span className="text-[#A78BFA]" aria-hidden="true">✦</span>{t.hero.trust.engine}</span>
            <span className="flex items-center gap-1.5"><span className="text-[#60A5FA]" aria-hidden="true">⬡</span>{t.hero.trust.tools}</span>
            <span className="flex items-center gap-1.5"><span className="text-[#34D399]" aria-hidden="true">✓</span>{t.hero.trust.gdpr}</span>
          </div>
        </div>
      </section>

      {/* Tracks */}
      <section className="px-6 py-24 bg-[#050505]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className={eyebrow}>{t.tracks.eyebrow}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">{t.tracks.heading}</h2>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto">{t.tracks.intro}</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {t.tracks.list.map((track, i) => (
              <Link
                key={track.href}
                href={track.href}
                className="rounded-2xl p-7 transition-transform hover:-translate-y-0.5 block border"
                style={{ background: TRACK_STYLES[i].bg, borderColor: TRACK_STYLES[i].border }}
              >
                <div className="text-3xl mb-4" style={{ color: TRACK_STYLES[i].color }} aria-hidden="true">{TRACK_STYLES[i].icon}</div>
                <h3 className="font-semibold text-white text-lg mb-2">{track.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{track.desc}</p>
                <p className="mt-4 text-xs font-medium" style={{ color: TRACK_STYLES[i].color }}>{t.tracks.more}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Programme */}
      <section id="cohort" className="px-6 py-24 bg-black">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className={eyebrow}>{t.programme.eyebrow}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">{t.programme.heading}</h2>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto">{t.programme.intro}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mb-6">
            {[t.programme.school, t.programme.summer].map(card => (
              <div key={card.title} className="rounded-2xl p-8 border border-white/[0.1] bg-white/[0.02]">
                <h3 className="text-xl font-bold text-white mb-4">{card.title}</h3>
                <dl className="text-sm">
                  {([[labels.who, card.who], [labels.hours, card.hours], [labels.length, card.length], [labels.price, card.price]]).map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                      <dt className="text-gray-400 shrink-0">{label}</dt>
                      <dd className="text-white text-end">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-400 text-center max-w-2xl mx-auto mb-14">{t.programme.rules}</p>

          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { share: '80', color: '#A78BFA', box: 'border-[#A78BFA]/20 bg-[#A78BFA]/[0.04]', ...t.programme.remote },
              { share: '20', color: '#818CF8', box: 'border-[#4141DD]/20 bg-[#4141DD]/[0.04]', ...t.programme.mentoring },
            ].map(card => (
              <div key={card.share} className={`rounded-2xl p-8 border ${card.box}`}>
                <div className="text-5xl font-black mb-4" style={{ color: card.color }}><bdi>{card.share}<span className="text-3xl">%</span></bdi></div>
                <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{card.body}</p>
                <ul className="space-y-2">
                  {card.items.map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-white/70">
                      <span className="w-1 h-1 rounded-full shrink-0" style={{ background: card.color }} />{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selection */}
      <section className="px-6 py-24 bg-[#050505]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className={eyebrow}>{t.selection.eyebrow}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">{t.selection.heading}</h2>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto">{t.selection.intro}</p>
          </div>
          <ol className="grid sm:grid-cols-2 gap-6">
            {t.selection.steps.map((step, i) => (
              <li key={step.label} className="rounded-2xl p-8 border border-white/[0.08] bg-white/[0.02]">
                <div className={`flex items-center gap-2 text-xs ${isRTL ? '' : 'font-mono'} mb-3 ${i === 0 ? 'text-[#A78BFA]' : 'text-[#818CF8]'}`}>
                  <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-[10px] font-bold" aria-hidden="true">{i + 1}</span>
                  {step.label}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.body}</p>
                <p className="mt-4 text-sm text-[#A78BFA]">{step.badge}</p>
                <p className="mt-2 text-xs text-white/50">{step.note}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 text-center">
            <Link href={applyPath} className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-black text-base transition-all hover:opacity-90" style={BUTTON}>
              {t.selection.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-24 bg-black">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className={eyebrow}>{t.faq.eyebrow}</p>
            <h2 className="text-3xl font-bold text-white">{t.faq.heading}</h2>
          </div>
          <div className="space-y-3">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group border border-white/[0.08] rounded-xl overflow-hidden">
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none text-white font-medium hover:bg-white/[0.02] transition-colors">
                  <span>{q}</span>
                  <span className="text-[#A78BFA] text-xl font-light shrink-0 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/[0.05] pt-4">{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Reading */}
      <section className="px-6 py-24 bg-[#050505] border-t border-white/[0.04]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className={eyebrow}>{t.reading.eyebrow}</p>
            <h2 className="text-3xl font-bold text-white">{t.reading.heading}</h2>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto text-sm">{t.reading.intro}</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {t.reading.list.map((post, i) => (
              <a
                key={post.slug}
                href={`https://eduentry.com/${locale}/blog/${post.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl p-7 border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all"
              >
                <div>
                  <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded-full mb-4 border" style={{ color: TRACK_STYLES[i].color, borderColor: TRACK_STYLES[i].border, background: TRACK_STYLES[i].bg }}>{post.tag}</span>
                  <h3 className="text-white font-semibold text-sm leading-snug mb-3">{post.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{post.desc}</p>
                </div>
                <p className="mt-5 text-xs font-medium group-hover:underline" style={{ color: TRACK_STYLES[i].color }}>{t.reading.more}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
