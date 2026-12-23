'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Question, Subject, SUBJECTS, QUESTIONS_PER_SUBJECT } from '@/types'
import type { AssessmentStrings } from '@/lib/assessment-i18n/types'
import { bandIndex, fmt, subjectInsight } from '@/lib/assessment-i18n/format'
import { assessmentPaths, claimHref, type AssessmentLocale } from '@/lib/assessment-i18n/locales'
import ProgressBar from '@/components/assessment/ProgressBar'
import QuestionCard from '@/components/assessment/QuestionCard'
import Button from '@/components/ui/Button'
import { getScoreColor } from '@/lib/assessment/adaptive'
import { trackEvent } from '@/lib/analytics'

/** Every screen of the test sets its own language and reading direction. */
function Screen({ t, className, children }: { t: AssessmentStrings; className: string; children: React.ReactNode }) {
  return <div lang={t.lang} dir={t.dir} className={className}>{children}</div>
}

// ── Loading screen (between questions) ────────────────────────────────────────

function LoadingQuestion({ t, isFirst = false }: { t: AssessmentStrings; isFirst?: boolean }) {
  const [factIndex] = useState(() => Math.floor(Math.random() * t.loading.facts.length))
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(interval)
  }, [])

  const isSlow = elapsed >= 8

  return (
    <Screen t={t} className="min-h-screen bg-[#f5f5f7]">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl border border-[#d2d2d7] p-5 sm:p-8 text-center space-y-6">
          {/* Spinner */}
          <div className="relative w-16 h-16 mx-auto">
            <div className="absolute inset-0 rounded-full border-4 border-[#e0e7ff]" />
            <div className="absolute inset-0 rounded-full border-4 border-[#4F46E5] border-t-transparent animate-spin" />
            <div className="absolute inset-2 rounded-full border-2 border-[#a5b4fc] border-b-transparent animate-spin [animation-direction:reverse] [animation-duration:0.8s]" />
          </div>

          {/* Headline */}
          <div className="space-y-2">
            <p className="text-[#1d1d1f] font-bold text-lg tracking-tight">{t.loading.title}</p>
            {isSlow ? (
              <p className="text-amber-600 text-sm leading-relaxed font-medium">
                {t.loading.slow}
              </p>
            ) : isFirst ? (
              <p className="text-[#6e6e73] text-sm leading-relaxed">
                {t.loading.first}
              </p>
            ) : (
              <p className="text-[#6e6e73] text-sm leading-relaxed">
                {t.loading.adapting}
              </p>
            )}
          </div>

          {/* Personalisation callout */}
          <div className="bg-indigo-50 border border-indigo-100 rounded-2xl px-5 py-4 text-start space-y-2">
            <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">{t.loading.calloutTitle}</p>
            <p className="text-sm text-indigo-900 leading-relaxed">
              {t.loading.calloutText}
            </p>
          </div>

          <div className="flex items-center justify-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5] animate-bounce [animation-delay:0ms]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5] animate-bounce [animation-delay:150ms]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5] animate-bounce [animation-delay:300ms]" />
          </div>

          {/* Fun fact */}
          <div className="border border-[#d2d2d7] rounded-2xl px-5 py-3.5 text-sm text-[#6e6e73] leading-relaxed bg-[#f5f5f7]">
            {t.loading.facts[factIndex]}
          </div>
        </div>
      </div>
    </Screen>
  )
}

// ── Start screen ──────────────────────────────────────────────────────────────

function StartScreen({ t, resuming, onStart, prefetchReady }: { t: AssessmentStrings; resuming: boolean; onStart: () => void; prefetchReady: boolean }) {
  return (
    <Screen t={t} className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#d2d2d7] shadow-sm p-6 sm:p-8 space-y-6 text-center">
        <div className="space-y-2">
          <h1 className="text-xl font-bold text-[#1d1d1f]">{resuming ? t.start.resumeTitle : t.start.title}</h1>
          <p className="text-base text-[#6e6e73] leading-relaxed">{resuming ? t.start.resumeText : t.start.promise}</p>
        </div>
        <div className="space-y-2">
          <button
            onClick={onStart}
            className="w-full bg-[#4F46E5] hover:bg-[#4338CA] text-white font-bold text-base px-8 py-4 rounded-xl transition-colors"
          >
            {resuming ? t.start.resumeCta : t.start.cta}
          </button>
          {!prefetchReady && !resuming && (
            <p className="text-center text-xs text-[#6e6e73] flex items-center justify-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#aeaeb2] animate-pulse" />
              {t.start.preparing}
            </p>
          )}
        </div>
      </div>
    </Screen>
  )
}

// ── Section timer helper ──────────────────────────────────────────────────────

function formatElapsed(t: AssessmentStrings, secs: number) {
  const m = Math.floor(secs / 60)
  return m < 1 ? t.progress.underOneMinute : fmt(t.progress.minutes, { n: m })
}

// ── Break screen helpers ──────────────────────────────────────────────────────

function standardizedToPercentile(score: number): number {
  const z = (score - 100) / 15
  const t = 1 / (1 + 0.2316419 * Math.abs(z))
  const poly = t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))))
  const cdf = 1 - (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * z * z) * poly
  const p = z >= 0 ? cdf : 1 - cdf
  return Math.round(Math.max(1, Math.min(99, p * 100)))
}

// ── Types ─────────────────────────────────────────────────────────────────────

interface SessionState {
  current_subject: Subject
  subject_index: number
  question_index: number
  difficulty_level: number
  completed_subjects: Subject[]
}

interface BreakScore {
  completedSubject: Subject
  standardized: number
  percentage: number
}

type FetchResult =
  | { type: 'question'; question: Question; session: SessionState }
  | { type: 'break'; nextSubject: Subject; score: BreakScore | null }
  | { type: 'complete' }
  | { type: 'error'; message: string }

// ── Main component ────────────────────────────────────────────────────────────

export default function AssessmentClient({ assessmentId, urlGuestToken, loggedIn, locale, t, resuming }: {
  assessmentId: string
  urlGuestToken?: string
  loggedIn?: boolean
  locale: AssessmentLocale
  /** Strings for this test's language, chosen on the server. */
  t: AssessmentStrings
  /** True when at least one question was already answered. */
  resuming: boolean
}) {
  const router = useRouter()
  const paths = assessmentPaths(locale)

  function guestHeaders(): HeadersInit {
    const token = typeof window !== 'undefined'
      ? localStorage.getItem(`guestToken_${assessmentId}`) ?? undefined
      : undefined
    return token ? { 'X-Guest-Token': token } : {}
  }


  type Phase = 'warmup' | 'loading' | 'question' | 'break' | 'error'
  const [phase, setPhase]               = useState<Phase>('warmup')
  const [question, setQuestion]         = useState<Question | null>(null)
  const [session, setSession]           = useState<SessionState | null>(null)
  const [subjectBreak, setSubjectBreak] = useState<Subject | null>(null)
  const [breakScore, setBreakScore]     = useState<BreakScore | null>(null)
  const [error, setError]               = useState('')
  const [copiedLink, setCopiedLink]     = useState(false)
  const [isGuest, setIsGuest]           = useState(false)
  const [showSavePanel, setShowSavePanel] = useState(false)
  const [saveEmail, setSaveEmail]       = useState('')
  const [saveState, setSaveState]       = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [breakCountdown, setBreakCountdown] = useState<number | null>(null)
  const [bannerEmail, setBannerEmail] = useState('')
  const [bannerState, setBannerState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  // Section elapsed timer
  const [sectionTimeElapsed, setSectionTimeElapsed] = useState(0)
  const prevSubjectRef = useRef<string | null>(null)

  // Detect guest after mount (localStorage unavailable on server).
  // If a token arrived via URL (email reminder link), persist it first.
  useEffect(() => {
    if (urlGuestToken) {
      localStorage.setItem(`guestToken_${assessmentId}`, urlGuestToken)
    }
    // loggedIn overrides localStorage — assessment was claimed after account creation
    setIsGuest(!loggedIn && !!localStorage.getItem(`guestToken_${assessmentId}`))
    // Clear resume meta once the user has a real account
    if (loggedIn) localStorage.removeItem(`guestAcMeta_${assessmentId}`)
  }, [assessmentId, urlGuestToken, loggedIn])

  // Auto-open save panel on the first break; reset for subsequent breaks
  useEffect(() => {
    setShowSavePanel(subjectBreak === SUBJECTS[1])
    setSaveEmail('')
    setSaveState('idle')
    setBreakCountdown(subjectBreak ? 15 : null)
  }, [subjectBreak])

  // Countdown auto-advance on break screen
  useEffect(() => {
    if (breakCountdown === null || phase !== 'break') return
    if (breakCountdown === 0) { fetchNextQuestion(); return }
    const t = setTimeout(() => setBreakCountdown((c) => (c ?? 1) - 1), 1000)
    return () => clearTimeout(t)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [breakCountdown, phase])

  // Cancel countdown the moment the save/register panel becomes visible
  useEffect(() => {
    if (showSavePanel) setBreakCountdown(null)
  }, [showSavePanel])

  // Reset elapsed timer when subject changes
  useEffect(() => {
    if (!session) return
    if (prevSubjectRef.current !== session.current_subject) {
      prevSubjectRef.current = session.current_subject
      setSectionTimeElapsed(0)
    }
  }, [session?.current_subject])

  // Count up elapsed time while actively answering (question + loading phases)
  useEffect(() => {
    if (phase !== 'question' && phase !== 'loading') return
    const interval = setInterval(() => {
      setSectionTimeElapsed((t) => t + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [phase])

  // Warn on tab close / navigation away during active question
  useEffect(() => {
    if (phase !== 'question' && phase !== 'loading') return
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [phase])

  const pendingRef  = useRef<FetchResult | null>(null)
  const isFirstRef  = useRef(true)
  const [prefetchReady, setPrefetchReady] = useState(false)
  const [isFirstQuestionLoading, setIsFirstQuestionLoading] = useState(false)

  // The three steps before question 1 is on screen, to see where new visitors leave.
  // Skipped for resumed tests.
  const funnelRef = useRef({ seen: false, shown: false, seenAt: 0 })
  function trackStep(name: 'assessment_start_screen' | 'assessment_ready_click' | 'assessment_first_question') {
    if (resuming) return
    trackEvent(name, {
      label: locale,
      guest: !loggedIn,
      seconds: Math.round((Date.now() - funnelRef.current.seenAt) / 1000),
    })
  }
  useEffect(() => {
    if (funnelRef.current.seen) return
    funnelRef.current.seen = true
    funnelRef.current.seenAt = Date.now()
    trackStep('assessment_start_screen')
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function applyResult(result: FetchResult) {
    setIsFirstQuestionLoading(false)
    if (result.type === 'question' && !funnelRef.current.shown) {
      funnelRef.current.shown = true
      trackStep('assessment_first_question')
    }
    if (result.type === 'complete') {
      localStorage.removeItem(`guestAcMeta_${assessmentId}`)
      router.push(`/assessment/${assessmentId}/complete`)
    } else if (result.type === 'error') {
      setError(result.message)
      setPhase('error')
    } else if (result.type === 'break') {
      if (result.score) {
        trackEvent('assessment_subject_complete', {
          label: result.score.completedSubject,
          standardized_score: result.score.standardized,
        })
      }
      setSubjectBreak(result.nextSubject)
      setBreakScore(result.score)
      setPhase('break')
    } else {
      setQuestion(result.question)
      setSession(result.session)
      setPhase('question')
    }
  }

  async function doFetch(retries = 2): Promise<FetchResult> {
    try {
      const res = await fetch(`/api/assessment/${assessmentId}/question`, { headers: guestHeaders() })
      const data = await res.json()
      if (!res.ok) {
        // Server classifies the failure; only transient "overloaded" is worth retrying.
        if (data.code === 'overloaded' && retries > 0) {
          await new Promise((r) => setTimeout(r, 3000))
          return doFetch(retries - 1)
        }
        return {
          type: 'error',
          message: data.code === 'unavailable' ? t.errors.unavailable : data.code === 'overloaded' ? t.errors.overloaded : t.errors.unknown,
        }
      }
      if (data.completed) return { type: 'complete' }
      if (data.subject_break) {
        const score: BreakScore | null = data.completed_subject
          ? {
              completedSubject: data.completed_subject,
              standardized: data.subject_standardized,
              percentage: data.subject_percentage,
            }
          : null
        return { type: 'break', nextSubject: data.next_subject, score }
      }
      return { type: 'question', question: data.question, session: data.session }
    } catch {
      return { type: 'error', message: t.errors.network }
    }
  }

  async function fetchNextQuestion() {
    setPhase('loading')
    setQuestion(null)
    setSubjectBreak(null)
    const result = await doFetch()
    applyResult(result)
  }

  // Back to previous question
  async function handleBack() {
    setPhase('loading')
    setQuestion(null)
    try {
      const res = await fetch(`/api/assessment/${assessmentId}/back`, { method: 'POST', headers: guestHeaders() })
      const data = await res.json()
      if (!res.ok) { setError(t.errors.back); setPhase('error'); return }
      setQuestion(data.question)
      setSession(data.session)
      setPhase('question')
    } catch {
      setError(t.errors.network)
      setPhase('error')
    }
  }

  // Start fetching immediately so the first question is ready when the user clicks
  useEffect(() => {
    doFetch().then((result) => {
      setPrefetchReady(true)
      if (!isFirstRef.current) {
        applyResult(result)
      } else {
        pendingRef.current = result
      }
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handleInterstitialDone() {
    isFirstRef.current = false
    trackStep('assessment_ready_click')
    if (pendingRef.current) {
      applyResult(pendingRef.current)
    } else {
      setIsFirstQuestionLoading(true)
      setPhase('loading')
    }
  }

  // Safety timeout: if loading stalls for >30s, surface an error so the user
  // can tap "Try again" rather than staring at a spinner indefinitely.
  useEffect(() => {
    if (phase !== 'loading') return
    const timer = setTimeout(() => {
      setError(t.errors.timeout)
      setPhase('error')
    }, 30_000)
    return () => clearTimeout(timer)
  }, [phase, t])

  useEffect(() => {
    if (!question) return
    fetch(`/api/assessment/${assessmentId}/prefetch`, { method: 'POST', headers: guestHeaders() }).catch(() => {})
  }, [question?.id, assessmentId])

  async function handleAnswer(selectedAnswer: string, timeTaken: number) {
    if (!question) return null
    const res = await fetch(`/api/assessment/${assessmentId}/answer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...guestHeaders() },
      body: JSON.stringify({ question_id: question.id, selected_answer: selectedAnswer, time_taken_seconds: timeTaken }),
    })
    const data = await res.json()
    if (data.all_complete) {
      localStorage.removeItem(`guestAcMeta_${assessmentId}`)
      router.push(`/assessment/${assessmentId}/complete`)
      return null
    }
    return {
      isCorrect: data.is_correct as boolean,
      correctAnswer: data.correct_answer as string,
      explanation: (data.explanation ?? null) as string | null,
      selectedAnswer,
    }
  }

  // ── Render ──────────────────────────────────────────────────────────────────

  if (phase === 'warmup') return <StartScreen t={t} resuming={resuming} onStart={handleInterstitialDone} prefetchReady={prefetchReady} />
  if (phase === 'loading') return <LoadingQuestion t={t} isFirst={isFirstQuestionLoading} />

  if (phase === 'error') {
    return (
      <Screen t={t} className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-4">
        <div className="w-full max-w-sm bg-white rounded-3xl border border-[#d2d2d7] p-8 text-center space-y-5">
          <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-7 h-7 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v4m0 4h.01M12 3a9 9 0 110 18A9 9 0 0112 3z" />
            </svg>
          </div>
          <div className="space-y-2">
            <p className="font-bold text-[#1d1d1f] text-base">{t.errors.title}</p>
            <p className="text-[#6e6e73] text-sm leading-relaxed">
              {error || t.errors.unknown}
            </p>
          </div>
          <Button onClick={fetchNextQuestion}>{t.errors.tryAgain}</Button>
          <p className="text-[11px] text-[#aeaeb2]">{t.errors.note}</p>
        </div>
      </Screen>
    )
  }

  if (phase === 'break' && subjectBreak) {
    // The API advances to the next subject before the break, so the next
    // subject's index equals the number of subjects already completed.
    const doneCount  = SUBJECTS.indexOf(subjectBreak)
    const total      = SUBJECTS.length
    const remaining  = total - doneCount
    const isLastLeg  = remaining === 1
    return (
      <Screen t={t} className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-3xl border border-[#d2d2d7] shadow-sm p-6 sm:p-8 text-center space-y-6">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#1d1d1f] mb-1 tracking-tight">
              {fmt(t.break.done, { n: doneCount, total })}
            </h2>
            <p className="text-[#6e6e73] text-sm">
              {isLastLeg
                ? t.break.lastLeg
                : fmt(t.break.nextUp, { subject: t.subjects[subjectBreak] })}
            </p>
          </div>

          {/* Subject result teaser */}
          {breakScore && (() => {
            const pct = standardizedToPercentile(breakScore.standardized)
            const topPct = Math.max(1, 100 - pct)
            const insight = subjectInsight(t, breakScore.completedSubject, breakScore.standardized)
            const color = getScoreColor(breakScore.standardized)
            return (
              <div className="rounded-2xl border border-[#d2d2d7] bg-[#f5f5f7] p-5 text-start space-y-3">
                <p className="text-xs font-semibold text-[#6e6e73] uppercase tracking-wider">
                  {fmt(t.break.result, { subject: t.subjects[breakScore.completedSubject] })}
                </p>
                <div className="flex items-center justify-between gap-3 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2 min-w-0">
                    <span className="text-4xl font-bold tabular-nums shrink-0" style={{ color }}>
                      {breakScore.standardized}
                    </span>
                    <span className="text-sm font-semibold" style={{ color }}>
                      {t.bands[bandIndex(breakScore.standardized)]}
                    </span>
                  </div>
                  <div className="text-end shrink-0">
                    <p className="text-xl font-bold text-[#1d1d1f]">{fmt(t.break.top, { n: topPct })}</p>
                    <p className="text-[11px] text-[#6e6e73]">{t.break.sameAge}</p>
                  </div>
                </div>
                <p className="text-sm text-[#3d3d3f] leading-relaxed">{insight}</p>
                {isGuest && (
                  <div className="border-t border-[#d2d2d7] pt-3 flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-[#4F46E5]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#1d1d1f]">{t.break.focusTitle}</p>
                      <p className="text-xs text-[#6e6e73] mt-0.5 leading-relaxed">
                        {t.break.focusText}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )
          })()}

          {/* Subject progress segments */}
          <div className="flex items-center gap-1.5">
            {Array.from({ length: total }).map((_, i) => (
              <div
                key={i}
                className="flex-1 h-2 rounded-full transition-colors"
                style={{ backgroundColor: i < doneCount ? '#22C55E' : '#E5E7EB' }}
              />
            ))}
          </div>

          <div
            className="rounded-2xl p-4 text-sm"
            style={isLastLeg
              ? { backgroundColor: '#ecfdf5', color: '#047857' }
              : { backgroundColor: '#f5f5f7', color: '#6e6e73' }}
          >
            {isLastLeg
              ? t.break.lastLegNote
              : t.break.savedNote}
          </div>

          {isGuest && (() => {
            const gt = typeof window !== 'undefined' ? localStorage.getItem(`guestToken_${assessmentId}`) ?? '' : ''
            const url = claimHref(paths.register, assessmentId, gt)
            return (
              <div className="rounded-2xl bg-[#eef2ff] border border-[#c7d2fe] px-4 py-4 space-y-3">
                <div className="flex items-start gap-2.5 text-sm text-[#3730a3]">
                  <svg className="w-4 h-4 shrink-0 mt-0.5 text-[#4F46E5]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span className="text-start">{t.break.registerNote}</span>
                </div>
                <a
                  href={url}
                  className="block w-full text-sm font-semibold text-center bg-[#4F46E5] text-white rounded-xl py-3 hover:bg-[#4338CA] transition-colors"
                >
                  {t.createAccount}
                </a>
              </div>
            )
          })()}

          <button
            onClick={() => { setBreakCountdown(null); fetchNextQuestion() }}
            className="w-full bg-[#4F46E5] hover:bg-[#4338CA] text-white font-bold text-base px-8 py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <span>{fmt(isLastLeg ? t.break.finishWith : t.break.continueTo, { subject: t.subjects[subjectBreak] })}</span>
            {breakCountdown !== null && breakCountdown > 0 && (
              <span className="text-sm font-normal opacity-70 tabular-nums">({breakCountdown})</span>
            )}
          </button>

          {!isLastLeg && (() => {
            if (!isGuest) {
              return (
                <button
                  onClick={() => { setBreakCountdown(null); router.push(paths.dashboard) }}
                  className="w-full text-sm text-[#6e6e73] hover:text-[#1d1d1f] py-2 transition-colors"
                >
                  {t.break.finishLater}
                </button>
              )
            }

            if (!showSavePanel) {
              return (
                <button
                  onClick={() => { setBreakCountdown(null); setShowSavePanel(true) }}
                  className="w-full text-sm text-[#6e6e73] hover:text-[#1d1d1f] py-2 transition-colors"
                >
                  {t.break.finishLater}
                </button>
              )
            }

            const guestToken = localStorage.getItem(`guestToken_${assessmentId}`) ?? ''
            const claimUrl = claimHref(paths.register, assessmentId, guestToken)

            return (
              <div className="rounded-2xl border border-[#d2d2d7] bg-[#f5f5f7] p-5 space-y-4 text-start">
                <div>
                  <p className="text-sm font-semibold text-[#1d1d1f]">{t.break.saveTitle}</p>
                  <p className="text-xs text-[#6e6e73] mt-0.5">{t.break.saveText}</p>
                </div>

                {saveState === 'sent' ? (
                  <p className="text-sm text-green-700 font-medium">{t.break.emailSent}</p>
                ) : (
                  <>
                    <a
                      href={claimUrl}
                      className="block w-full text-sm font-semibold text-center bg-[#4F46E5] text-white rounded-xl py-3.5 hover:bg-[#4338CA] transition-colors"
                    >
                      {t.createAccount}
                    </a>
                    <p className="text-center text-xs text-[#aeaeb2]">{t.break.orEmail}</p>
                    <input
                      type="email"
                      aria-label={t.banner.emailPlaceholder}
                  placeholder={t.banner.emailPlaceholder}
                  dir="ltr"
                      value={saveEmail}
                      onChange={e => setSaveEmail(e.target.value)}
                      className="w-full text-sm border border-[#d2d2d7] rounded-xl px-4 py-3 bg-white text-[#1d1d1f] placeholder-[#aeaeb2] focus:outline-none focus:border-[#4F46E5] focus:ring-1 focus:ring-[#4F46E5]"
                    />
                    <button
                      onClick={async () => {
                        if (!saveEmail.includes('@') || saveState === 'sending') return
                        setSaveState('sending')
                        try {
                          const res = await fetch('/api/assessment/guest-reminder', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ email: saveEmail, assessmentId, guestToken }),
                          })
                          setSaveState(res.ok ? 'sent' : 'error')
                        } catch {
                          setSaveState('error')
                        }
                      }}
                      disabled={!saveEmail.includes('@') || saveState === 'sending'}
                      className="w-full text-sm font-medium text-[#6e6e73] border border-[#d2d2d7] rounded-xl py-3.5 hover:bg-white transition-colors disabled:opacity-40"
                    >
                      {saveState === 'sending' ? t.break.sending : saveState === 'error' ? t.errors.tryAgain : t.break.emailMe}
                    </button>
                    <button
                      onClick={async () => {
                        await navigator.clipboard.writeText(window.location.href)
                        setCopiedLink(true)
                        setTimeout(() => setCopiedLink(false), 3000)
                      }}
                      className="w-full text-xs text-[#aeaeb2] hover:text-[#6e6e73] py-1 transition-colors"
                    >
                      {copiedLink ? t.break.linkCopied : t.break.copyLink}
                    </button>
                  </>
                )}
              </div>
            )
          })()}
        </div>
      </Screen>
    )
  }

  if (!question || !session) return <LoadingQuestion t={t} />

  return (
    <Screen t={t} className="min-h-screen bg-[#f5f5f7]">
      <div className="max-w-2xl mx-auto px-4 py-5 sm:py-8 space-y-4">
        <div className="bg-white rounded-3xl border border-[#d2d2d7] p-5">
          <ProgressBar
            t={t}
            subjectIndex={session.subject_index}
            questionIndex={session.question_index}
            currentSubject={session.current_subject}
            completedSubjects={session.completed_subjects}
            elapsed={formatElapsed(t, sectionTimeElapsed)}
          />
        </div>
        {isGuest && session.subject_index === 0 && session.question_index >= 3 && session.question_index < 14 && bannerState !== 'sent' && (
          <div className="bg-[#eef2ff] border border-[#c7d2fe] rounded-2xl px-5 py-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="shrink-0 w-8 h-8 rounded-full bg-[#c7d2fe] flex items-center justify-center">
                  <svg className="w-4 h-4 text-[#4F46E5]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1d1d1f]">{t.banner.title}</p>
                  <p className="text-xs text-[#4338ca] mt-0.5">{t.banner.text}</p>
                </div>
              </div>
              <form
                onSubmit={async (e) => {
                  e.preventDefault()
                  if (!bannerEmail || bannerState === 'sending') return
                  setBannerState('sending')
                  try {
                    const guestToken = localStorage.getItem(`guestToken_${assessmentId}`) ?? ''
                    const res = await fetch('/api/assessment/guest-reminder', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ email: bannerEmail, assessmentId, guestToken }),
                    })
                    setBannerState(res.ok ? 'sent' : 'error')
                  } catch {
                    setBannerState('error')
                  }
                }}
                className="flex items-center gap-2 w-full sm:w-auto"
              >
                <input
                  type="email"
                  required
                  value={bannerEmail}
                  onChange={(e) => setBannerEmail(e.target.value)}
                  aria-label={t.banner.emailPlaceholder}
                  placeholder={t.banner.emailPlaceholder}
                  dir="ltr"
                  className="flex-1 sm:w-44 text-sm border border-[#c7d2fe] bg-white rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent"
                />
                <button
                  type="submit"
                  disabled={bannerState === 'sending'}
                  className="shrink-0 bg-[#4F46E5] text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-[#4338CA] transition-colors disabled:opacity-60"
                >
                  {bannerState === 'sending' ? '…' : t.banner.save}
                </button>
              </form>
            </div>
            {bannerState === 'error' && (
              <p className="text-xs text-red-600 mt-2">{t.somethingWrong}</p>
            )}
          </div>
        )}

        <div className="bg-white rounded-3xl border border-[#d2d2d7] p-6">
          <QuestionCard
            t={t}
            question={question}
            onAnswer={handleAnswer}
            onNext={fetchNextQuestion}
            onBack={session.question_index > 0 ? handleBack : undefined}
            questionNumber={session.question_index + 1}
            totalQuestions={QUESTIONS_PER_SUBJECT}
          />
        </div>
      </div>
    </Screen>
  )
}
