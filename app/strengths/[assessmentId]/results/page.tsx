import { isAdminEmail } from '@/lib/admin'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { redirect, notFound } from 'next/navigation'
import Navbar from '@/components/dashboard/Navbar'
import PublicFooter from '@/components/layout/PublicFooter'
import { Trait } from '@/lib/personality-questions'
import { getPersonalityI18n } from '@/lib/personality-i18n'
import { getAge } from '@/lib/utils'
import StrengthsRadarChart from './StrengthsRadarChart'
import PrintButton from './PrintButton'
import SummaryPoller from './SummaryPoller'
import PeerComparison from './PeerComparison'
import ExpandableAISummary from './ExpandableAISummary'
import ExpandableTraitsTable, { type TraitRow } from './ExpandableTraitsTable'
import Link from 'next/link'

const VIRTUE_COLORS: Record<string, string> = {
  Wisdom:        'bg-blue-100 text-blue-700',
  Courage:       'bg-orange-100 text-orange-700',
  Humanity:      'bg-pink-100 text-pink-700',
  Justice:       'bg-teal-100 text-teal-700',
  Temperance:    'bg-purple-100 text-purple-700',
  Transcendence: 'bg-amber-100 text-amber-700',
}

const TRAIT_VIRTUE: Record<Trait, string> = {
  curiosity: 'Wisdom', creativity: 'Wisdom', love_of_learning: 'Wisdom',
  perspective: 'Wisdom', judgment: 'Wisdom',
  bravery: 'Courage', perseverance: 'Courage', honesty: 'Courage', zest: 'Courage',
  love: 'Humanity', kindness: 'Humanity', social_intelligence: 'Humanity',
  teamwork: 'Justice', fairness: 'Justice', leadership: 'Justice',
  forgiveness: 'Temperance', humility: 'Temperance', prudence: 'Temperance', self_regulation: 'Temperance',
  appreciation_of_beauty: 'Transcendence', gratitude: 'Transcendence',
  hope: 'Transcendence', humor: 'Transcendence', spirituality: 'Transcendence',
}

export default async function StrengthsResultsPage({
  params,
  searchParams,
}: {
  params: Promise<{ assessmentId: string }>
  searchParams?: Promise<{ locale?: string }>
}) {
  const { assessmentId } = await params
  const sp = await searchParams
  const locale = sp?.locale ?? 'en'
  const t = getPersonalityI18n(locale)

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const admin = createAdminClient()
  const { data: result } = await admin
    .from('personality_results')
    .select('*, personality_assessments(parent_id, age_tier, children(name, date_of_birth))')
    .eq('assessment_id', assessmentId)
    .single()

  if (!result) notFound()

  const pa = result.personality_assessments as unknown as {
    parent_id: string
    age_tier: number
    children: { name: string; date_of_birth: string } | null
  } | null

  const dashHref = locale !== 'en' ? `/${locale}/dashboard` : '/dashboard'

  if (!pa?.children || (pa.parent_id !== user.id && !isAdminEmail(user.email))) redirect(dashHref)

  const child = pa.children
  const age = getAge(child.date_of_birth)
  const traitScores = result.trait_scores as Record<Trait, number>
  const topStrengths = result.top_strengths as Trait[]
  const growthAreas = result.growth_areas as Trait[]

  const sortedTraits = (Object.entries(traitScores) as [Trait, number][])
    .sort((a, b) => b[1] - a[1])

  // Compute average scores across all this parent's completed assessments
  const { data: siblingAssessments } = await admin
    .from('personality_assessments')
    .select('id')
    .eq('parent_id', pa.parent_id)
    .eq('status', 'completed')
    .neq('id', assessmentId)

  let avgScores: Record<string, number> | null = null
  if (siblingAssessments && siblingAssessments.length > 0) {
    const siblingIds = siblingAssessments.map((a) => a.id)
    const { data: siblingResults } = await admin
      .from('personality_results')
      .select('trait_scores')
      .in('assessment_id', siblingIds)

    if (siblingResults && siblingResults.length > 0) {
      const totals: Record<string, { sum: number; count: number }> = {}
      for (const r of siblingResults) {
        for (const [trait, score] of Object.entries(r.trait_scores as Record<string, number>)) {
          if (!totals[trait]) totals[trait] = { sum: 0, count: 0 }
          totals[trait].sum += score
          totals[trait].count += 1
        }
      }
      avgScores = {}
      for (const [trait, { sum, count }] of Object.entries(totals)) {
        avgScores[trait] = sum / count
      }
    }
  }

  // Peer comparison: aggregate across ALL platform users, same age tier.
  // Below this number the average is meaningless and could reveal one child's scores.
  const MIN_PEERS = 5
  const AGE_RANGES: Record<number, string> = { 1: '6–9', 2: '10–13', 3: '14–17', 4: '18–20' }
  const ageRange = AGE_RANGES[pa.age_tier] ?? ''

  const { data: peerAssessments } = await admin
    .from('personality_assessments')
    .select('id')
    .eq('age_tier', pa.age_tier)
    .eq('status', 'completed')
    .neq('id', assessmentId)

  let peerAvgScores: Record<string, number> | null = null
  let peerCount = 0
  if (peerAssessments && peerAssessments.length >= MIN_PEERS) {
    const peerIds = peerAssessments.map((a) => a.id)
    const { data: peerResults } = await admin
      .from('personality_results')
      .select('trait_scores')
      .in('assessment_id', peerIds)

    if (peerResults && peerResults.length >= MIN_PEERS) {
      peerCount = peerResults.length
      const totals: Record<string, { sum: number; count: number }> = {}
      for (const r of peerResults) {
        for (const [trait, score] of Object.entries(r.trait_scores as Record<string, number>)) {
          if (!totals[trait]) totals[trait] = { sum: 0, count: 0 }
          totals[trait].sum += score
          totals[trait].count += 1
        }
      }
      peerAvgScores = {}
      for (const [trait, { sum, count }] of Object.entries(totals)) {
        peerAvgScores[trait] = sum / count
      }
    }
  }

  const traitRows: TraitRow[] = sortedTraits.map(([trait, score]) => {
    const virtue = TRAIT_VIRTUE[trait]
    return {
      trait,
      label: t.traitLabels[trait],
      score,
      virtueLabel: t.virtueNames[virtue] ?? virtue,
      virtueColor: VIRTUE_COLORS[virtue] ?? 'bg-[#eef2ff] text-[#4F46E5]',
    }
  })

  const radarData = sortedTraits.map(([trait, score]) => ({
    trait: t.traitLabels[trait],
    score,
    avg: avgScores?.[trait] ?? null,
    peerAvg: peerAvgScores?.[trait] ?? null,
    fullMark: 5,
  }))



  return (
    <div className="min-h-screen bg-[#f5f5f7] flex flex-col" dir={t.dir}>
      <Navbar locale={locale} />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8" id="print-area">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1d1d1f] tracking-tight">{t.resultsTitle(child.name)}</h1>
            <p className="text-sm text-[#6e6e73] mt-0.5">{t.ageLabel(age)} · {new Date().toLocaleDateString(locale === 'ar' ? 'ar-EG' : locale === 'zh' ? 'zh-CN' : locale, { day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
          <div className="flex items-center gap-3">
            <PrintButton label={t.printBtn} />
            <Link href={dashHref} className="text-sm text-[#4F46E5] font-medium hover:underline whitespace-nowrap">
              {t.backToDashboard}
            </Link>
          </div>
        </div>

        {/* Top strengths */}
        <div className="bg-white rounded-3xl border border-[#d2d2d7] p-6 space-y-4">
          <h2 className="text-sm font-semibold text-[#1d1d1f]">{t.topStrengthsTitle}</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {topStrengths.map((trait, i) => {
              const virtue = TRAIT_VIRTUE[trait]
              const colorClass = VIRTUE_COLORS[virtue] ?? 'bg-[#eef2ff] text-[#4F46E5]'
              return (
                <div key={trait} className="rounded-2xl bg-[#f5f5f7] border border-[#d2d2d7] p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${colorClass}`}>{t.virtueNames[virtue] ?? virtue}</span>
                    <span className="text-xs font-semibold text-[#4F46E5]">#{i + 1}</span>
                  </div>
                  <p className="font-bold text-[#1d1d1f]">{t.traitLabels[trait]}</p>
                  <p className="text-xs text-[#6e6e73] leading-relaxed">{t.traitDescriptions[trait]}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <div
                        key={n}
                        className={`w-5 h-5 rounded-full border text-[10px] flex items-center justify-center font-bold ${
                          n <= Math.round(traitScores[trait])
                            ? 'bg-[#4F46E5] border-[#4F46E5] text-white'
                            : 'border-[#d2d2d7] text-[#d2d2d7]'
                        }`}
                      />
                    ))}
                    <span className="text-xs text-[#6e6e73] ml-1">{traitScores[trait].toFixed(1)}/5</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Radar chart */}
        <div className="bg-white rounded-3xl border border-[#d2d2d7] p-6">
          <h2 className="text-sm font-semibold text-[#1d1d1f] mb-4">{t.strengthsSection}</h2>
          <StrengthsRadarChart
            data={radarData}
            showAvg={!!avgScores}
            showPeerAvg={!!peerAvgScores}
            scoreLabel={t.traitScore}
            avgLabel={t.avgLabel}
            peerAvgLabel={t.peerAvgLabel}
          />
        </div>

        {/* Growth areas */}
        <div className="bg-white rounded-3xl border border-[#d2d2d7] p-6 space-y-4">
          <h2 className="text-sm font-semibold text-[#1d1d1f]">{t.growthAreasTitle}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {growthAreas.map((trait) => {
              const virtue = TRAIT_VIRTUE[trait]
              const colorClass = VIRTUE_COLORS[virtue] ?? 'bg-[#eef2ff] text-[#4F46E5]'
              return (
                <div key={trait} className="rounded-2xl bg-[#f5f5f7] border border-[#d2d2d7] p-5 space-y-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${colorClass}`}>{t.virtueNames[virtue] ?? virtue}</span>
                  <p className="font-semibold text-[#1d1d1f]">{t.traitLabels[trait]}</p>
                  <p className="text-xs text-[#6e6e73] leading-relaxed">{t.traitDescriptions[trait]}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* AI Summary */}
        <SummaryPoller hasSummary={!!result.ai_summary} />
        {result.ai_summary ? (
          <ExpandableAISummary
            summary={result.ai_summary}
            assessmentId={assessmentId}
            title={t.aiSummaryTitle}
            showMoreLabel={t.showMore}
          />
        ) : (
          <div className="bg-white rounded-3xl border border-[#d2d2d7] p-6 space-y-3">
            <h2 className="text-sm font-semibold text-[#1d1d1f]">{t.aiSummaryTitle}</h2>
            <div className="space-y-2 animate-pulse">
              <div className="h-3 bg-[#f0f0f0] rounded-full w-full" />
              <div className="h-3 bg-[#f0f0f0] rounded-full w-5/6" />
              <div className="h-3 bg-[#f0f0f0] rounded-full w-4/5" />
              <div className="h-3 bg-[#f0f0f0] rounded-full w-full mt-2" />
              <div className="h-3 bg-[#f0f0f0] rounded-full w-3/4" />
            </div>
          </div>
        )}

        {/* Peer comparison */}
        {peerAvgScores && (
          <PeerComparison
            childName={child.name}
            traitScores={traitScores}
            peerAvgScores={peerAvgScores}
            peerCount={peerCount}
            ageRange={ageRange}
            traitLabels={t.traitLabels}
            dir={t.dir}
            t={{
              peerTitle:    t.peerTitle,
              peerSubtitle: t.peerSubtitle,
              peerAbove:    t.peerAbove,
              peerBelow:    t.peerBelow,
              peerAvgLabel: t.peerAvgLabel,
            }}
          />
        )}

        {/* All traits table */}
        <ExpandableTraitsTable
          rows={traitRows}
          assessmentId={assessmentId}
          title={t.strengthsSection}
          traitHeader={t.traitHeader}
          virtueHeader={t.virtueHeader}
          traitScore={t.traitScore}
          showMoreLabel={t.showMore}
        />

      </main>
      <PublicFooter locale={locale} />
    </div>
  )
}
