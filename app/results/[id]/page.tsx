import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { isAdminEmail } from '@/lib/admin'
import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/dashboard/Navbar'
import PrintButton from './PrintButton'
import { SUBJECTS, type Subject } from '@/types'
import { getScoreColor, getScoreBgColor } from '@/lib/assessment/adaptive'
import { getAssessmentStrings } from '@/lib/assessment-i18n'
import { bandIndex, fmt, topicName } from '@/lib/assessment-i18n/format'
import { assessmentPaths, toAssessmentLocale } from '@/lib/assessment-i18n/locales'
import { RichText } from '@/components/assessment/TestText'
import RegenRecommendations from './RegenRecommendations'
import Confetti from './Confetti'
import BellCurve, { type BellCurveSubject } from '@/components/landing/BellCurve'
import TrackResultsView from './TrackResultsView'

export default async function ResultsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const adminMode = isAdminEmail(user.email)
  const db = createAdminClient()

  const [{ data: result }, { data: session }] = await Promise.all([
    db
      .from('results')
      .select('*, assessments(*, children(*))')
      .eq('assessment_id', id)
      .single(),
    db
      .from('assessment_sessions')
      .select('subject_scores')
      .eq('assessment_id', id)
      .single(),
  ])

  if (!result) notFound()

  const assessment = result.assessments as {
    children: { name: string; parent_id: string; date_of_birth: string } | null
    completed_at: string
    locale?: string
    guest_name: string | null
  }

  // Guest assessments have no child. Admins can still view them; everyone else
  // is sent to the guest partial results page.
  if (!assessment.children && !adminMode) redirect(`/academic-assessment/results/${id}`)

  if (assessment.children && !adminMode && assessment.children.parent_id !== user.id) redirect('/dashboard')

  const locale = toAssessmentLocale(assessment.locale)
  const t = getAssessmentStrings(locale)
  const r = t.report
  const paths = assessmentPaths(locale)
  // Same date style as before for English; Western digits everywhere, like the scores.
  const completedOn = assessment.completed_at
    ? new Intl.DateTimeFormat(`${locale === 'en' ? 'en-GB' : locale}-u-nu-latn`, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(assessment.completed_at))
    : ''

  const child = assessment.children ?? {
    name: assessment.guest_name ?? 'Guest',
    parent_id: '',
    date_of_birth: '',
  }
  const subjectScores = result.subject_scores as Record<string, {
    raw_score: number
    standardized_score: number
    percentage: number
    topics: Record<string, { correct: number; total: number; percentage: number }>
  }>

  const sessionScores = (session?.subject_scores ?? {}) as Record<string, {
    difficulty_sum: number
    total: number
  }>

  const recommendations = result.recommendations as { subject: string; tip: string }[] | null
  const band = bandIndex(result.standardized_score)

  const SUBJECT_CURVE_COLORS: Record<Subject, string> = {
    english: '#4F46E5',
    mathematics: '#0D9488',
    verbal_reasoning: '#7C3AED',
    nonverbal_reasoning: '#DB2777',
  }

  const bellCurveSubjects: BellCurveSubject[] = SUBJECTS
    .filter((s) => subjectScores[s]?.standardized_score)
    .map((s) => ({
      score:    subjectScores[s].standardized_score,
      label:    t.subjectsShort[s],
      color:    SUBJECT_CURVE_COLORS[s],
      dotColor: SUBJECT_CURVE_COLORS[s],
    }))

  return (
    <div lang={t.lang} dir={t.dir} className="min-h-screen bg-gray-50">
      <TrackResultsView assessmentId={id} standardizedScore={result.standardized_score} />
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          nav, .no-print { display: none !important; }
          body { background: white; }
          .shadow-sm { box-shadow: none !important; }
          main { padding: 16px !important; }
          h1 { font-size: 18px !important; }
          .rounded-2xl { border-radius: 8px !important; }
          @page { margin: 1cm; }
        }
      `}} />
      <Confetti />
      <Navbar locale={locale === 'en' ? undefined : locale} />
      <main className="max-w-4xl mx-auto px-6 py-10 space-y-8">
        {/* Header */}
        <div>
          <Link href={paths.dashboard} className="text-sm text-gray-500 hover:text-gray-700">
            {t.dir === 'rtl' ? '→' : '←'} {t.backToDashboard}
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{fmt(r.title, { name: child.name })}</h1>
              <p className="text-gray-500 text-sm mt-1">
                {fmt(r.completed, { date: completedOn })}
              </p>
            </div>
            <div className={`rounded-2xl border px-6 py-4 text-center ${getScoreBgColor(result.standardized_score)}`}>
              <div className={`text-3xl font-bold ${getScoreColor(result.standardized_score)}`}>
                {result.standardized_score}
              </div>
              <div className="text-xs font-medium text-gray-500 mt-0.5">{r.overall}</div>
              <div className={`text-sm font-semibold mt-1 ${getScoreColor(result.standardized_score)}`}>
                {t.bands[band]}
              </div>
            </div>
          </div>

        </div>

        {/* Percentile bell curve */}
        {bellCurveSubjects.length > 0 && (
          <BellCurve subjects={bellCurveSubjects} title={r.curveTitle} zoneLabels={r.curveBands} percentileFormat={r.percentile} hideScores />
        )}

        {/* International context */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">{r.intlTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { flag: '🇬🇧', system: r.systems.uk,   text: r.intl.uk[band], color: 'border-blue-100 bg-blue-50' },
              { flag: '🇺🇸', system: r.systems.us,   text: r.intl.us[band], color: 'border-violet-100 bg-violet-50' },
              { flag: '🌍', system: r.systems.pisa, text: r.intl.pisa[band], color: 'border-emerald-100 bg-emerald-50' },
              { flag: '🎓', system: r.systems.ib,   text: r.intl.ib[band], color: 'border-amber-100 bg-amber-50' },
            ].map(({ flag, system, text, color }) => (
              <div key={system} className={`rounded-2xl border p-5 ${color}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{flag}</span>
                  <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">{system}</span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-3 text-center">
            {fmt(r.footnote, { score: result.standardized_score })}
          </p>
        </section>

        {/* Subject scores */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">{r.subjectScores}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SUBJECTS.map((subject) => {
              const score = subjectScores[subject]
              if (!score) return null
              const ss = sessionScores[subject]
              const avgDifficulty = ss?.total > 0
                ? (ss.difficulty_sum / ss.total).toFixed(1)
                : null
              const totalQuestions = Object.values(score.topics).reduce((a, t) => a + t.total, 0)
              return (
                <div key={subject} className="bg-white rounded-2xl border border-gray-100 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-900">{t.subjects[subject]}</h3>
                    <span className={`text-xl font-bold ${getScoreColor(score.standardized_score)}`}>
                      {score.standardized_score}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>{fmt(r.correctOf, { n: score.raw_score, total: totalQuestions || '—' })}</span>
                      <span>{score.percentage}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          score.percentage >= 80 ? 'bg-emerald-500' :
                          score.percentage >= 60 ? 'bg-blue-500' :
                          score.percentage >= 40 ? 'bg-amber-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${score.percentage}%` }}
                      />
                    </div>
                  </div>

                  {/* Topic breakdown */}
                  {Object.entries(score.topics).length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">{r.topics}</p>
                      {Object.entries(score.topics).map(([topic, topicScore]) => (
                        <div key={topic} className="flex items-center gap-2">
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between text-xs text-gray-600 mb-0.5">
                              <span className="truncate">{topicName(t, topic)}</span>
                              <span className="flex-shrink-0 ms-2">{topicScore.correct}/{topicScore.total}</span>
                            </div>
                            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  topicScore.percentage >= 80 ? 'bg-emerald-400' :
                                  topicScore.percentage >= 60 ? 'bg-blue-400' :
                                  topicScore.percentage >= 40 ? 'bg-amber-400' :
                                  'bg-red-400'
                                }`}
                                style={{ width: `${topicScore.percentage}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
                    <span className={`text-sm font-medium ${getScoreColor(score.standardized_score)}`}>
                      {t.bands[bandIndex(score.standardized_score)]}
                    </span>
                    {avgDifficulty && (
                      <span className="text-xs text-gray-400">
                        {fmt(r.avgDifficulty, { n: avgDifficulty })}
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* AI Recommendations */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">{r.recsTitle}</h2>
          <RegenRecommendations assessmentId={id} initialRecs={recommendations} t={t} />
        </section>

        {/* Score legend */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-900 mb-4">{r.guide}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { range: '70–84', label: t.bands[0], color: 'text-red-600', bg: 'bg-red-50' },
              { range: '85–94', label: t.bands[1], color: 'text-amber-600', bg: 'bg-amber-50' },
              { range: '95–109', label: t.bands[2], color: 'text-indigo-600', bg: 'bg-indigo-50' },
              { range: '110–119', label: t.bands[3], color: 'text-blue-600', bg: 'bg-blue-50' },
              { range: '120–130', label: t.bands[4], color: 'text-emerald-600', bg: 'bg-emerald-50' },
            ].map(({ range, label, color, bg }) => (
              <div key={range} className={`${bg} rounded-xl p-3 text-center`}>
                <div className={`text-sm font-bold ${color}`}>{range}</div>
                <div className="text-xs text-gray-500 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3 flex-wrap no-print">
          <Link href={paths.dashboard} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            {t.backToDashboard}
          </Link>
          <PrintButton label={r.print} />
        </div>

        {/* Methodology disclaimer */}
        <div className="border-t border-gray-100 pt-6 text-xs text-gray-400 space-y-1.5 leading-relaxed">
          <p className="font-medium text-gray-500">{r.aboutTitle}</p>
          {r.about.map((line) => (
            <p key={line}><RichText text={line} linkClassName="underline hover:text-gray-600 transition-colors" /></p>
          ))}
        </div>
      </main>
    </div>
  )
}
