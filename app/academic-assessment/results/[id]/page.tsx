import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { cookies } from 'next/headers'
import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import { getAssessmentStrings } from '@/lib/assessment-i18n'
import type { AssessmentStrings } from '@/lib/assessment-i18n/types'
import { fmt, guestBandLabel } from '@/lib/assessment-i18n/format'
import { assessmentPaths, toAssessmentLocale } from '@/lib/assessment-i18n/locales'
import GuestResultsGate from './GuestResultsGate'

type SubjectResult = {
  raw_score: number
  standardized_score: number
  percentage: number
  topics: Record<string, { correct: number; total: number }>
}

function ScoreBand({ t, score }: { t: AssessmentStrings; score: number }) {
  const label = guestBandLabel(t, score)
  if (score >= 120) return <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">{label}</span>
  if (score >= 110) return <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full">{label}</span>
  if (score >= 90)  return <span className="text-xs font-bold text-gray-700 bg-gray-100 px-2 py-0.5 rounded-full">{label}</span>
  if (score >= 80)  return <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">{label}</span>
  return <span className="text-xs font-bold text-red-700 bg-red-100 px-2 py-0.5 rounded-full">{label}</span>
}

function ScoreRing({ score, scale }: { score: number; scale: string }) {
  const pct = Math.min(100, Math.max(0, ((score - 70) / 60) * 100))
  const r = 44
  const circ = 2 * Math.PI * r
  const dash = (pct / 100) * circ
  const color = score >= 110 ? '#10b981' : score >= 90 ? '#4F46E5' : score >= 80 ? '#f59e0b' : '#ef4444'

  return (
    <svg width="120" height="120" viewBox="0 0 120 120" className="mx-auto">
      <circle cx="60" cy="60" r={r} fill="none" stroke="#e5e7eb" strokeWidth="10" />
      <circle
        cx="60" cy="60" r={r} fill="none"
        stroke={color} strokeWidth="10"
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90 60 60)"
      />
      <text x="60" y="56" textAnchor="middle" fontSize="22" fontWeight="700" fill="#1d1d1f">{score}</text>
      <text x="60" y="72" textAnchor="middle" fontSize="10" fill="#6e6e73" direction="ltr">{scale}</text>
    </svg>
  )
}

export default async function GuestAcademicResultsPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ token?: string }>
}) {
  const { id } = await params
  const { token: tokenParam } = await searchParams
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const cookieStore = await cookies()
  // Accept token from cookie (normal flow) or ?token= query param (email link)
  const guestToken = cookieStore.get('ac_tok')?.value ?? tokenParam
  const admin = createAdminClient()

  if (user) {
    // Logged-in user: claim if token matches, then redirect to full results
    if (guestToken) {
      const { data: guestAssessment } = await admin
        .from('assessments')
        .select('id, guest_name, guest_age, guest_token')
        .eq('id', id)
        .eq('guest_token', guestToken)
        .single()

      if (guestAssessment) {
        const approxDob = ageToDob(guestAssessment.guest_age ?? 10)
        const { data: child } = await admin
          .from('children')
          .insert({ name: guestAssessment.guest_name ?? 'Child', date_of_birth: approxDob, parent_id: user.id })
          .select('id')
          .single()
        if (child) {
          await admin
            .from('assessments')
            .update({ child_id: child.id, guest_token: null })
            .eq('id', id)
        }
        redirect(`/results/${id}`)
      }
    }
    // Check if this assessment belongs to the user already
    const { data: owned } = await admin
      .from('assessments')
      .select('id, child_id, children(parent_id)')
      .eq('id', id)
      .single()
    if (owned?.children) {
      const child = owned.children as unknown as { parent_id: string }
      if (child.parent_id === user.id) redirect(`/results/${id}`)
    }
    redirect('/academic-assessment')
  }

  // Guest flow
  if (!guestToken) redirect('/academic-assessment')

  const { data: assessment } = await admin
    .from('assessments')
    .select('*')
    .eq('id', id)
    .eq('guest_token', guestToken)
    .single()

  if (!assessment) redirect('/academic-assessment')
  const locale = toAssessmentLocale(assessment.locale)
  const t = getAssessmentStrings(locale)
  const paths = assessmentPaths(locale)
  if (assessment.status !== 'completed') {
    redirect(`/assessment/${id}/question`)
  }

  const { data: result } = await admin
    .from('results')
    .select('overall_score, standardized_score, subject_scores')
    .eq('assessment_id', id)
    .single()

  if (!result) notFound()

  const childName = assessment.guest_name ?? t.yourChild
  const stdScore = result.standardized_score ?? 100
  const subjectScores = result.subject_scores as Record<string, SubjectResult>
  const subjects = ['english', 'mathematics', 'verbal_reasoning', 'nonverbal_reasoning'] as const

  return (
    <div lang={t.lang} dir={t.dir} className="min-h-screen bg-[#f5f5f7] flex flex-col">
      <PublicNav locale={locale} />
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-10 space-y-6">

        <div>
          <h1 className="text-2xl font-bold text-[#1d1d1f]">{fmt(t.guest.title, { name: childName })}</h1>
          <p className="text-sm text-[#6e6e73] mt-1">{t.guest.subtitle}</p>
        </div>

        {/* Overall score card */}
        <div className="bg-white rounded-3xl border border-[#d2d2d7] p-6 text-center space-y-3">
          <p className="text-sm font-semibold text-[#6e6e73]">{t.guest.overall}</p>
          <ScoreRing score={stdScore} scale={t.guest.scale} />
          <ScoreBand t={t} score={stdScore} />
          <p className="text-xs text-[#6e6e73] max-w-xs mx-auto">
            {t.guest.scaleNote}
          </p>
        </div>

        {/* Subject scores — free */}
        <div className="bg-white rounded-3xl border border-[#d2d2d7] p-6 space-y-4">
          <h2 className="text-sm font-semibold text-[#1d1d1f]">{t.guest.subjectScores}</h2>
          <div className="grid gap-3">
            {subjects.map((subject) => {
              const s = subjectScores?.[subject]
              const score = s?.standardized_score ?? 100
              return (
                <div key={subject} className="rounded-2xl bg-[#f5f5f7] border border-[#d2d2d7] p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-[#1d1d1f]">{t.subjects[subject]}</p>
                    <p className="text-xs text-[#6e6e73] mt-0.5">{t.subjectDescriptions[subject]}</p>
                  </div>
                  <div className="text-end shrink-0">
                    <p className="text-xl font-bold text-[#4F46E5]">{score}</p>
                    <ScoreBand t={t} score={score} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Locked section — topic detail + AI insights */}
        <GuestResultsGate
          assessmentId={id}
          guestToken={guestToken!}
          childName={childName}
          registerPath={paths.register}
          loginPath={paths.login}
          t={t}
          subjectScores={subjectScores}
        />

        {/* Dubai consulting nudge */}
        <div className="bg-amber-50 rounded-3xl border border-amber-200 p-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <p className="text-xs font-semibold text-amber-700 uppercase tracking-wider mb-1">{t.guest.dubaiKicker}</p>
            <h3 className="text-base font-bold text-[#1d1d1f] mb-1">{t.guest.dubaiTitle}</h3>
            <p className="text-sm text-[#6e6e73] leading-relaxed">
              {t.guest.dubaiText}
            </p>
          </div>
          <a href="https://www.edualist.com/dubai/" target="_blank" rel="noopener noreferrer" className="shrink-0 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors whitespace-nowrap text-center">
            {t.guest.dubaiCta}
          </a>
        </div>

        {/* Personality nudge */}
        <div className="bg-[#fffbeb] rounded-3xl border border-[#fde68a] p-6 text-center space-y-3">
          <p className="text-xs font-semibold text-amber-600 uppercase tracking-wider">{t.guest.strengthsKicker}</p>
          <h3 className="text-base font-bold text-[#1d1d1f]">{fmt(t.guest.strengthsTitle, { name: childName })}</h3>
          <p className="text-sm text-[#92400e] leading-relaxed max-w-sm mx-auto">
            {t.guest.strengthsText}
          </p>
          <Link
            href={paths.personality}
            className="inline-block bg-[#D97706] text-white font-semibold text-sm px-6 py-3 rounded-xl hover:bg-[#B45309] transition-colors shadow-sm"
          >
            {t.guest.strengthsCta}
          </Link>
        </div>

      </main>
      <PublicFooter locale={locale} />
    </div>
  )
}

function ageToDob(age: number): string {
  const d = new Date()
  d.setFullYear(d.getFullYear() - age)
  return d.toISOString().slice(0, 10)
}
