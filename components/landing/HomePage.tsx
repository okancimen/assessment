import Link from 'next/link'
import BellCurve from './BellCurve'
import SampleResultCard from './SampleResultCard'
import CtaLink from '@/components/ui/CtaLink'
import GuestAcademicStartForm from '@/app/academic-assessment/GuestAcademicStartForm'
import { AUTHOR_TEXT, AuthorPhoto, AUTHOR_PROFILE_URL } from '@/components/blog/Author'
import { SAMPLE_REPORT_PATHS } from '@/components/sample-report/paths'
import { SAMPLE_PERSONALITY_PATHS } from '@/lib/sample-personality-i18n'
import { HOME_PATHS, HOME_STRINGS } from '@/lib/home-i18n'
import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'

interface Props {
  locale: AssessmentLocale
  posts: { slug: string; title: string }[]
  /** Extra shortcuts, shown on the English page only. */
  tools?: { href: string; label: string }[]
}

const H2 = 'text-3xl sm:text-4xl font-bold tracking-tight text-[#1d1d1f] text-balance'
const TEXT_LINK = 'text-sm font-semibold text-[#4F46E5] hover:underline'

/** Everything between the menu and the footer on the seven home pages. */
export default function HomePage({ locale, posts, tools }: Props) {
  const s = HOME_STRINGS[locale]
  const paths = HOME_PATHS[locale]
  const founder = AUTHOR_TEXT[locale]
  const arrow = locale === 'ar' ? '←' : '→'
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: s.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section id="academic" className="bg-[#eef2ff]">
        <div className="max-w-6xl mx-auto px-6 pt-10 pb-14 sm:pt-16 sm:pb-20 grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-12 lg:gap-16 items-center">
          <div>
            <h1 className="text-[2rem] sm:text-5xl font-bold leading-[1.12] tracking-tight text-[#1d1d1f] text-balance mb-4">{s.title}</h1>
            <p className="text-base sm:text-lg text-[#515154] leading-relaxed mb-6 max-w-xl">{s.sub}</p>
            <div className="max-w-md [&>*]:max-w-none">
              <GuestAcademicStartForm locale={locale} />
            </div>
          </div>
          <div className="w-full max-w-md mx-auto lg:max-w-none">
            <SampleResultCard locale={locale} label={s.sampleLabel} person={s.samplePerson} />
            <p className="mt-4 text-center">
              <CtaLink href={SAMPLE_REPORT_PATHS[locale]} label={`home_sample_${locale}`} className={TEXT_LINK}>{s.sampleLink} {arrow}</CtaLink>
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className={H2}>{s.reportTitle}</h2>
          <p className="mt-3 text-[#636366]">{s.reportSub}</p>
          <ul className="grid sm:grid-cols-3 gap-6 sm:gap-10 my-9">
            {s.reportPoints.map((p) => (
              <li key={p.title}>
                <h3 className="font-semibold text-[#1d1d1f] mb-1">{p.title}</h3>
                <p className="text-sm text-[#636366] leading-relaxed">{p.text}</p>
              </li>
            ))}
          </ul>
          <BellCurve locale={locale} />
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#f5f5f7]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className={H2}>{s.stepsTitle}</h2>
          <ol className="grid sm:grid-cols-3 gap-8 sm:gap-10 mt-9">
            {s.steps.map((step, i) => (
              <li key={step.title}>
                <span aria-hidden="true" className="flex w-8 h-8 rounded-full bg-[#4F46E5] text-white text-sm font-bold items-center justify-center mb-4">{i + 1}</span>
                <h3 className="font-semibold text-[#1d1d1f] mb-1">{step.title}</h3>
                <p className="text-sm text-[#636366] leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className={H2}>{s.scoringTitle}</h2>
          <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-10 lg:gap-16 mt-7 items-start">
            <div className="space-y-4 text-[#515154] leading-relaxed">
              {s.scoring.map((p) => <p key={p}>{p}</p>)}
              <p><Link href={paths.methodology} className={TEXT_LINK}>{s.scoringLink} {arrow}</Link></p>
            </div>
            <div className="flex gap-4 items-start">
              <AuthorPhoto />
              <div>
                <p className="font-bold text-[#1d1d1f]">Özlem Çimen</p>
                <p className="text-sm text-[#636366]">{s.founderLabel}</p>
                <p className="text-sm text-[#515154] leading-relaxed mt-2">{founder.bio}</p>
                <a href={AUTHOR_PROFILE_URL} className={`inline-block mt-2 ${TEXT_LINK}`}>{founder.more}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#f5f5f7]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className={H2}>{s.otherTitle}</h2>
          <div className="grid sm:grid-cols-2 gap-5 mt-9">
            <div id="personality" className="bg-white rounded-3xl border border-[#d2d2d7] p-6 sm:p-8 flex flex-col">
              <h3 className="text-xl font-bold text-[#1d1d1f]">{s.personality.title}</h3>
              <p className="text-sm text-[#636366] mt-1">{s.personality.meta}</p>
              <p className="text-[#515154] leading-relaxed mt-4 mb-6">{s.personality.text}</p>
              <p className="mt-auto flex flex-wrap gap-x-6 gap-y-2">
                <CtaLink href={paths.personality} label={`home_personality_${locale}`} className={TEXT_LINK}>{s.personality.cta} {arrow}</CtaLink>
                <Link href={SAMPLE_PERSONALITY_PATHS[locale]} className="text-sm text-[#636366] hover:underline">{s.personality.sample}</Link>
              </p>
            </div>
            <div id="internship" className="bg-white rounded-3xl border border-[#d2d2d7] p-6 sm:p-8 flex flex-col">
              <h3 className="text-xl font-bold text-[#1d1d1f]">{s.internship.title}</h3>
              <p className="text-sm text-[#636366] mt-1">{s.internship.meta}</p>
              <p className="text-[#515154] leading-relaxed mt-4 mb-6">{s.internship.text}</p>
              <p className="mt-auto">
                <CtaLink href={paths.fellowship} label={`home_internship_${locale}`} className={TEXT_LINK}>{s.internship.cta} {arrow}</CtaLink>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-14 lg:gap-16">
          <div>
            <h2 className={H2}>{s.faqTitle}</h2>
            <div className="mt-6 divide-y divide-[#d2d2d7] border-y border-[#d2d2d7]">
              {s.faq.map(({ q, a }) => (
                <details key={q} className="group">
                  <summary className="flex justify-between items-center gap-4 py-4 cursor-pointer list-none font-semibold text-[#1d1d1f] [&::-webkit-details-marker]:hidden">
                    {q}
                    <svg aria-hidden="true" className="w-5 h-5 shrink-0 text-[#4F46E5] transition-transform group-open:rotate-180" viewBox="0 0 20 20" fill="none"><path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </summary>
                  <p className="pb-5 text-sm text-[#515154] leading-relaxed">{a}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="space-y-10">
            {tools && (
              <div>
                <h2 className="text-lg font-bold text-[#1d1d1f] mb-3">{s.toolsTitle}</h2>
                <ul className="space-y-2.5">
                  {tools.map((l) => <li key={l.href}><Link href={l.href} className={TEXT_LINK}>{l.label}</Link></li>)}
                </ul>
              </div>
            )}
            <div>
              <h2 className="text-lg font-bold text-[#1d1d1f] mb-3">{s.guidesTitle}</h2>
              <ul className="space-y-2.5">
                {posts.map((p) => <li key={p.slug}><Link href={`${paths.blog}/${p.slug}`} className="text-sm text-[#515154] hover:text-[#4F46E5] hover:underline leading-snug">{p.title}</Link></li>)}
                <li><Link href={paths.blog} className={TEXT_LINK}>{s.allGuides} {arrow}</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#4F46E5] text-center px-6">
        <h2 className="text-3xl font-bold text-white">{s.finalTitle}</h2>
        <p className="text-indigo-100 mt-2 mb-7">{s.finalSub}</p>
        <CtaLink href={paths.academic} label={`home_bottom_${locale}`} className="inline-block bg-white text-[#4F46E5] hover:bg-indigo-50 font-bold px-8 py-4 rounded-xl transition-colors">
          {s.finalCta}
        </CtaLink>
      </section>
    </>
  )
}
