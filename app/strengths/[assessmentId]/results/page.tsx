import { isAdminEmail } from '@/lib/admin'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { redirect, notFound } from 'next/navigation'
import Navbar from '@/components/dashboard/Navbar'
import PublicFooter from '@/components/layout/PublicFooter'
import { Trait } from '@/lib/personality-questions'
import { getPersonalityI18n } from '@/lib/personality-i18n'
import { getAge } from '@/lib/utils'
import StrengthCards from '@/components/personality/StrengthCards'
import StrengthsProfile from '@/components/personality/StrengthsProfile'
import PrintButton from './PrintButton'
import SummaryPoller from './SummaryPoller'
import PeerComparison from './PeerComparison'
import ExpandableAISummary from './ExpandableAISummary'
import Link from 'next/link'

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
    .select('*, personality_assessments(parent_id, child_id, age_tier, children(name, date_of_birth))')
    .eq('assessment_id', assessmentId)
    .single()

  if (!result) notFound()

  const pa = result.personality_assessments as unknown as {
    parent_id: string
    child_id: string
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

  // Average of this parent's other children. The child's own earlier tests don't count.
  const { data: siblingAssessments } = await admin
    .from('personality_assessments')
    .select('id')
    .eq('parent_id', pa.parent_id)
    .eq('status', 'completed')
    .neq('child_id', pa.child_id)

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
    // Guest tests have no child, and a plain "not equal" would drop them.
    .or(`child_id.is.null,child_id.neq.${pa.child_id}`)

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

        <StrengthCards title={t.topStrengthsTitle} traits={topStrengths} scores={traitScores} t={t} />

        <StrengthsProfile scores={traitScores} avg={peerAvgScores} siblingAvg={avgScores} avgLabel={t.peerAvgLabel} t={t} />

        <StrengthCards title={t.growthAreasTitle} traits={growthAreas} scores={traitScores} t={t} />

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
          <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-8 space-y-3">
            <h2 className="text-base font-semibold text-gray-900">{t.aiSummaryTitle}</h2>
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
            subtitle={t.peerSubtitle(peerCount, ageRange)}
            traitLabels={t.traitLabels}
            dir={t.dir}
            t={{
              peerTitle:    t.peerTitle,
              peerAbove:    t.peerAbove,
              peerBelow:    t.peerBelow,
              peerAvgLabel: t.peerAvgLabel,
            }}
          />
        )}

      </main>
      <PublicFooter locale={locale} />
    </div>
  )
}
