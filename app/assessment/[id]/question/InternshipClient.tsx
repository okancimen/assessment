'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import {
  InternshipSubject,
  InternshipTrack,
  INTERNSHIP_QUESTIONS_PER_SUBJECT,
  getInternshipPhase,
  getInternshipSubjects,
  Question,
} from '@/types'
import QuestionCard from '@/components/assessment/QuestionCard'
import Button from '@/components/ui/Button'
import { fmt } from '@/lib/assessment-i18n/format'
import type { AssessmentStrings } from '@/lib/assessment-i18n/types'
import type { InternshipStrings } from '@/lib/internship-i18n/test'

function LoadingQuestion({ s }: { s: InternshipStrings }) {
  const [factIndex, setFactIndex] = useState(0)
  const [fade, setFade] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false)
      setTimeout(() => { setFactIndex((i) => (i + 1) % s.loading.facts.length); setFade(true) }, 400)
    }, 5000)
    return () => clearInterval(timer)
  }, [s])

  return (
    <div lang={s.lang} dir={s.dir} className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-sm">
        <div className="relative w-16 h-16 mx-auto">
          <div className="absolute inset-0 rounded-full border-4 border-[#e0e7ff]" />
          <div className="absolute inset-0 rounded-full border-4 border-[#4F46E5] border-t-transparent animate-spin" />
        </div>
        <div className="space-y-1.5">
          <p className="text-[#1d1d1f] font-semibold text-base">{s.loading.title}</p>
          <p className="text-[#6e6e73] text-sm">{s.loading.text}</p>
        </div>
        <div
          className="bg-white border border-[#d2d2d7] rounded-2xl px-5 py-3.5 text-sm text-[#6e6e73] leading-relaxed transition-opacity duration-400"
          style={{ opacity: fade ? 1 : 0 }}
        >
          {s.loading.facts[factIndex]}
        </div>
      </div>
    </div>
  )
}

function WarmupCountdown({ count, s }: { count: number; s: InternshipStrings }) {
  return (
    <div lang={s.lang} dir={s.dir} className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-xs">
        <div className="relative w-28 h-28 mx-auto">
          <svg className="w-28 h-28 -rotate-90 absolute inset-0" viewBox="0 0 112 112">
            <circle cx="56" cy="56" r="50" fill="none" stroke="#e0e7ff" strokeWidth="6" />
            <circle cx="56" cy="56" r="50" fill="none" stroke="#4F46E5" strokeWidth="6"
              strokeDasharray={`${2 * Math.PI * 50}`}
              strokeDashoffset={`${2 * Math.PI * 50 * (count / 4)}`}
              className="transition-all duration-700"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span key={count} className="text-5xl font-bold text-[#4F46E5] animate-in zoom-in-50 duration-300">
              {count > 0 ? count : '🚀'}
            </span>
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-lg font-semibold text-[#1d1d1f]">{count > 0 ? s.warmup.ready : s.warmup.go}</p>
          <p className="text-sm text-[#6e6e73]">{s.warmup.text}</p>
        </div>
      </div>
    </div>
  )
}

// ── Internship progress bar ────────────────────────────────────────────────────

const PHASE_ORDER = ['aptitude', 'domain', 'soft_skills', 'interest'] as const

function InternshipProgressBar({
  currentSubject,
  questionIndex,
  questionsForSubject,
  completedSubjects,
  track,
  t,
  s,
}: {
  currentSubject: InternshipSubject
  questionIndex: number
  questionsForSubject: number
  completedSubjects: InternshipSubject[]
  track: InternshipTrack
  t: AssessmentStrings
  s: InternshipStrings
}) {
  const currentPhase = getInternshipPhase(currentSubject)
  const allSubjects = getInternshipSubjects(track)
  const completedPhases = new Set(completedSubjects.map(getInternshipPhase))
  // aptitude phase is complete only when both verbal + math are done
  if (completedSubjects.includes('aptitude_verbal') && completedSubjects.includes('aptitude_math')) {
    completedPhases.add('aptitude')
  }

  const totalQ = allSubjects.reduce((sum, sub) => sum + (INTERNSHIP_QUESTIONS_PER_SUBJECT[sub] ?? 0), 0)
  const doneQ = completedSubjects.reduce((sum, sub) => sum + (INTERNSHIP_QUESTIONS_PER_SUBJECT[sub] ?? 0), 0) + questionIndex
  const pct = Math.round((doneQ / totalQ) * 100)

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {PHASE_ORDER.map((phase, i) => {
            const done = completedPhases.has(phase)
            const active = phase === currentPhase && !done
            return (
              <div key={phase} className="flex items-center gap-2">
                <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
                  done ? 'bg-emerald-100 text-emerald-700' : active ? 'bg-[#eef2ff] text-[#4F46E5]' : 'bg-[#f5f5f7] text-[#6e6e73]'
                }`}>
                  {done && <svg className="w-3 h-3" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth={2.5}><polyline points="2 6 5 9 10 3" /></svg>}
                  {s.phases[phase]}
                </div>
                {i < PHASE_ORDER.length - 1 && <div className="w-3 h-px bg-[#d2d2d7]" />}
              </div>
            )
          })}
        </div>
        <span className="text-xs text-[#6e6e73] font-medium tabular-nums">{pct}%</span>
      </div>
      <div className="h-1.5 bg-[#f5f5f7] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#4F46E5] rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-xs text-[#6e6e73]">
        {s.phases[currentPhase]} · {fmt(t.progress.question, { n: questionIndex + 1, total: questionsForSubject })}
      </p>
    </div>
  )
}

// ── Types ──────────────────────────────────────────────────────────────────────

interface SessionState {
  current_subject: InternshipSubject
  subject_index: number
  question_index: number
  difficulty_level: number
  completed_subjects: InternshipSubject[]
}

type FetchResult =
  | { type: 'question'; question: Question; session: SessionState; track: InternshipTrack }
  | { type: 'break'; nextSubject: InternshipSubject; track: InternshipTrack }
  | { type: 'complete' }
  | { type: 'error'; message: string }

// ── Main component ─────────────────────────────────────────────────────────────

export default function InternshipClient({ assessmentId, t, s }: { assessmentId: string; t: AssessmentStrings; s: InternshipStrings }) {
  const router = useRouter()

  type Phase = 'warmup' | 'loading' | 'question' | 'break' | 'error'
  const [phase, setPhase]             = useState<Phase>('warmup')
  const [warmupCount, setWarmupCount] = useState(4)
  const [question, setQuestion]       = useState<Question | null>(null)
  const [session, setSession]         = useState<SessionState | null>(null)
  const [track, setTrack]             = useState<InternshipTrack>('tech')
  const [breakSubject, setBreakSubject] = useState<InternshipSubject | null>(null)
  const [error, setError]             = useState('')

  const pendingRef = useRef<FetchResult | null>(null)

  function applyResult(result: FetchResult) {
    if (result.type === 'complete') {
      router.push(`/assessment/${assessmentId}/complete`)
    } else if (result.type === 'error') {
      setError(result.message)
      setPhase('error')
    } else if (result.type === 'break') {
      setBreakSubject(result.nextSubject)
      setTrack(result.track)
      setPhase('break')
    } else {
      setQuestion(result.question)
      setSession(result.session)
      setTrack(result.track)
      setPhase('question')
    }
  }

  async function doFetch(retries = 2): Promise<FetchResult> {
    try {
      const res = await fetch(`/api/assessment/${assessmentId}/question`)
      const data = await res.json()
      if (!res.ok) {
        // Server classifies the failure; only transient "overloaded" is worth retrying.
        if (data.code === 'overloaded' && retries > 0) {
          await new Promise((r) => setTimeout(r, 3000))
          return doFetch(retries - 1)
        }
        return { type: 'error', message: data.code === 'unavailable' ? t.errors.unavailable : data.code === 'overloaded' ? t.errors.overloaded : t.errors.unknown }
      }
      if (data.completed) return { type: 'complete' }
      if (data.subject_break) return { type: 'break', nextSubject: data.next_subject, track: data.track }
      return { type: 'question', question: data.question, session: data.session, track: data.track }
    } catch {
      return { type: 'error', message: t.errors.network }
    }
  }

  async function fetchNextQuestion() {
    setPhase('loading')
    setQuestion(null)
    setBreakSubject(null)
    const result = await doFetch()
    applyResult(result)
  }

  useEffect(() => {
    let countdownDone = false
    doFetch().then((result) => {
      if (countdownDone) applyResult(result)
      else pendingRef.current = result
    })
    let count = 4
    const interval = setInterval(() => {
      count -= 1
      setWarmupCount(count)
      if (count <= 0) {
        clearInterval(interval)
        countdownDone = true
        if (pendingRef.current) applyResult(pendingRef.current)
        else setPhase('loading')
      }
    }, 1000)
    return () => clearInterval(interval)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Prefetch next question in background after each question loads
  useEffect(() => {
    if (!question) return
    fetch(`/api/assessment/${assessmentId}/prefetch`, { method: 'POST' }).catch(() => {})
  }, [question?.id, assessmentId])

  async function handleAnswer(selectedAnswer: string, timeTaken: number) {
    if (!question) return null
    const res = await fetch(`/api/assessment/${assessmentId}/answer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question_id: question.id, selected_answer: selectedAnswer, time_taken_seconds: timeTaken }),
    })
    const data = await res.json()
    if (data.all_complete) {
      // Trigger complete endpoint before redirecting
      await fetch(`/api/assessment/${assessmentId}/complete`, { method: 'POST' })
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

  if (phase === 'warmup') return <WarmupCountdown count={warmupCount} s={s} />
  if (phase === 'loading') return <LoadingQuestion s={s} />

  if (phase === 'error') {
    return (
      <div lang={s.lang} dir={s.dir} className="min-h-screen bg-[#f5f5f7] flex items-center justify-center">
        <div className="text-center space-y-4 max-w-sm px-4">
          <p className="text-red-600 text-sm">{error}</p>
          <Button onClick={fetchNextQuestion}>{t.errors.tryAgain}</Button>
        </div>
      </div>
    )
  }

  if (phase === 'break' && breakSubject) {
    const nextPhase = getInternshipPhase(breakSubject)
    return (
      <div lang={s.lang} dir={s.dir} className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-3xl border border-[#d2d2d7] shadow-sm p-8 text-center space-y-6">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#1d1d1f] mb-2 tracking-tight">{s.break.title}</h2>
            <p className="text-[#6e6e73] text-sm">
              {fmt(s.break.text, { phase: s.phases[nextPhase] })}
            </p>
          </div>
          <div className="bg-[#f5f5f7] rounded-2xl p-4 text-sm text-[#6e6e73]">
            {s.break.note}
          </div>
          <Button className="w-full bg-[#4F46E5] hover:bg-[#4338CA] text-white" size="lg" onClick={fetchNextQuestion}>
            {fmt(s.break.button, { phase: s.phases[nextPhase] })}
          </Button>
        </div>
      </div>
    )
  }

  if (!question || !session) return null

  const questionsForSubject = INTERNSHIP_QUESTIONS_PER_SUBJECT[session.current_subject] ?? 10

  return (
    <div lang={s.lang} dir={s.dir} className="min-h-screen bg-[#f5f5f7]">
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-4">
        <div className="bg-white rounded-3xl border border-[#d2d2d7] p-5">
          <InternshipProgressBar
            currentSubject={session.current_subject}
            questionIndex={session.question_index}
            questionsForSubject={questionsForSubject}
            completedSubjects={session.completed_subjects}
            track={track}
            t={t}
            s={s}
          />
        </div>
        <div className="bg-white rounded-3xl border border-[#d2d2d7] p-6">
          <QuestionCard
            question={question}
            onAnswer={handleAnswer}
            onNext={fetchNextQuestion}
            questionNumber={session.question_index + 1}
            totalQuestions={questionsForSubject}
            t={t}
            badge={s.phases[getInternshipPhase(session.current_subject)]}
          />
        </div>
      </div>
    </div>
  )
}
