import Link from 'next/link'
import { getPersonalityI18n } from '@/lib/personality-i18n'
import StrengthCards from '@/components/personality/StrengthCards'
import StrengthsProfile from '@/components/personality/StrengthsProfile'
import ExpandableAISummary from '@/app/strengths/[assessmentId]/results/ExpandableAISummary'
import PeerComparison from '@/app/strengths/[assessmentId]/results/PeerComparison'
import {
  SAMPLE_CHILD_NAME, SAMPLE_CHILD_AGE,
  SAMPLE_TRAIT_SCORES, SAMPLE_TOP_STRENGTHS, SAMPLE_GROWTH_AREAS, SAMPLE_PEER_AVG,
} from '@/lib/sample-personality'
import {
  SAMPLE_PERSONALITY_I18N, SAMPLE_PERSONALITY_PATHS, PERSONALITY_ASSESSMENT_PATHS,
  ACADEMIC_SAMPLE_PATHS, type SampleLocale,
} from '@/lib/sample-personality-i18n'

const BASE = 'https://eduentry.com'

export function buildSamplePersonalityMetadata(locale: SampleLocale) {
  const c = SAMPLE_PERSONALITY_I18N[locale]
  const url = `${BASE}${SAMPLE_PERSONALITY_PATHS[locale]}`
  const languages: Record<string, string> = {}
  for (const l of Object.keys(SAMPLE_PERSONALITY_PATHS) as SampleLocale[]) {
    languages[l === 'en' ? 'en-GB' : l] = `${BASE}${SAMPLE_PERSONALITY_PATHS[l]}`
  }
  languages['x-default'] = `${BASE}${SAMPLE_PERSONALITY_PATHS.en}`
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: url, languages },
    robots: { index: true, follow: true },
    openGraph: {
      url,
      title: c.metaTitle,
      description: c.metaDescription,
      images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
    },
  }
}

export default function SamplePersonalityReport({ locale }: { locale: SampleLocale }) {
  const c = SAMPLE_PERSONALITY_I18N[locale]
  const t = getPersonalityI18n(locale)
  const traitScores = SAMPLE_TRAIT_SCORES
  const assessmentHref = PERSONALITY_ASSESSMENT_PATHS[locale]
  const academicSampleHref = ACADEMIC_SAMPLE_PATHS[locale]

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: locale === 'en' ? BASE : `${BASE}/${locale}` },
      { '@type': 'ListItem', position: 2, name: c.metaTitle, item: `${BASE}${SAMPLE_PERSONALITY_PATHS[locale]}` },
    ],
  }

  return (
    <div className="flex-1 bg-[#f5f5f7]" dir={t.dir}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Sample banner + intro */}
      <div className="bg-white border-b border-[#e5e7eb] px-4 sm:px-6 py-10">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-100 text-amber-700 rounded-full px-3 py-1 text-xs font-semibold mb-5">
            {c.bannerLabel}
          </div>
          <div className="lg:grid lg:grid-cols-[1fr_auto] lg:gap-10 lg:items-end">
            <div>
              <h1 className="text-2xl font-bold text-[#1d1d1f] mb-3">{c.introHeading}</h1>
              <p className="text-[#6e6e73] leading-relaxed max-w-xl">{c.introBody}</p>
              <Link href={academicSampleHref} className="inline-block mt-4 text-sm font-medium text-[#4F46E5] hover:underline">
                {c.academicSampleLabel} →
              </Link>
            </div>
            <Link
              href={assessmentHref}
              className="mt-6 lg:mt-0 shrink-0 inline-block bg-[#D97706] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#B45309] transition-colors text-sm text-center"
            >
              {c.introCtaLabel}
            </Link>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-[#1d1d1f] tracking-tight">{t.resultsTitle(SAMPLE_CHILD_NAME)}</h2>
          <p className="text-sm text-[#6e6e73] mt-0.5">{t.ageLabel(SAMPLE_CHILD_AGE)} · {c.profileSubLabel}</p>
        </div>

        <StrengthCards title={t.topStrengthsTitle} traits={SAMPLE_TOP_STRENGTHS} scores={traitScores} t={t} />

        <StrengthsProfile scores={traitScores} avg={SAMPLE_PEER_AVG} avgLabel={c.exampleAvgLabel} t={t} />

        <StrengthCards title={t.growthAreasTitle} traits={SAMPLE_GROWTH_AREAS} scores={traitScores} t={t} />

        {/* AI Summary */}
        <ExpandableAISummary summary={c.aiSummary} assessmentId="sample" title={t.aiSummaryTitle} showMoreLabel={t.showMore} />

        {/* Peer comparison */}
        <PeerComparison
          childName={SAMPLE_CHILD_NAME}
          traitScores={traitScores}
          peerAvgScores={SAMPLE_PEER_AVG}
          subtitle={c.examplePeerNote}
          traitLabels={t.traitLabels}
          dir={t.dir}
          t={{
            peerTitle: t.peerTitle,
            peerAbove: t.peerAbove,
            peerBelow: t.peerBelow,
            peerAvgLabel: c.exampleAvgLabel,
          }}
        />

        {/* Closing CTA */}
        <div className="bg-[#fffbeb] rounded-3xl border border-[#fde68a] p-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <h2 className="text-base font-bold text-[#1d1d1f]">{c.closingHeading}</h2>
            <p className="text-sm text-[#92400e] mt-1">{c.closingBody}</p>
          </div>
          <Link
            href={assessmentHref}
            className="shrink-0 bg-[#D97706] hover:bg-[#B45309] text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors text-center"
          >
            {c.closingCtaLabel}
          </Link>
        </div>
      </main>
    </div>
  )
}
