import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { cookies } from 'next/headers'
import { generateQuestion } from '@/lib/claude/questions'
import { pickFirstQuestion } from '@/lib/assessment/first-question'
import { pickInternshipFirstQuestion } from '@/lib/assessment/internship-first-questions'
import { toAssessmentLocale } from '@/lib/assessment-i18n/locales'
import { generateInternshipQuestion } from '@/lib/claude/internship-questions'
import { estimateTheta, thetaToStandardized } from '@/lib/assessment/adaptive'
import { classifyAiError } from '@/lib/claude/errors'
import {
  Subject, SUBJECTS, QUESTIONS_PER_SUBJECT,
  InternshipTrack, InternshipSubject, getInternshipSubjects, INTERNSHIP_QUESTIONS_PER_SUBJECT,
} from '@/types'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    const cookieStore = await cookies()
    const guestToken = cookieStore.get('ac_tok')?.value ?? request.headers.get('x-guest-token') ?? undefined

    // Use admin client so guest (no RLS session) can read their own assessment
    const db = createAdminClient()

    // Each database call takes a noticeable fraction of a second on the live
    // site, so anything that doesn't depend on another result runs together.
    // Nothing read here is returned before the ownership checks below.
    const [{ data: { user } }, { data: assessment }, { data: session }] = await Promise.all([
      supabase.auth.getUser(),
      db.from('assessments')
        .select('*, children(parent_id, student_user_id, date_of_birth)')
        .eq('id', id)
        .single(),
      db.from('assessment_sessions').select('*').eq('assessment_id', id).single(),
    ])

    if (!user && !guestToken) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    if (!assessment) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    const isGuest = !assessment.child_id && !!assessment.guest_token
    const isInternship = assessment.assessment_type === 'internship' || assessment.assessment_type === 'internship_university'

    if (isGuest) {
      if (!guestToken || assessment.guest_token !== guestToken) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }
    } else {
      if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      const child = assessment.children as { parent_id: string; student_user_id: string | null; date_of_birth: string }
      const authorized = isInternship
        ? child.parent_id === user.id || child.student_user_id === user.id
        : child.parent_id === user.id
      if (!authorized) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    if (assessment.status === 'completed') return NextResponse.json({ completed: true })

    if (!session) return NextResponse.json({ error: 'Session not found' }, { status: 404 })

    // For guests child object is null; build a stub using guest_age
    const child = isGuest
      ? { parent_id: '', student_user_id: null, date_of_birth: guestAgeToDob(assessment.guest_age ?? 10) }
      : assessment.children as { parent_id: string; student_user_id: string | null; date_of_birth: string }

    if (isInternship) {
      return await handleInternshipQuestion(id, db, assessment, child, session, user?.id ?? '')
    }
    return await handleAcademicQuestion(id, db, assessment, child, session)
  } catch (err) {
    const { kind, status, message } = classifyAiError(err)
    // Log the raw cause for ops; return only the user-safe message + code.
    console.error('[assessment/question]', kind, err instanceof Error ? err.message : String(err))
    return NextResponse.json({ error: message, code: kind }, { status })
  }
}

/** Puts the question in the current slot and marks a new test as started. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function recordQuestion(supabase: any, assessment: any, session: any, questionId: string, usedPrefetch: boolean) {
  await Promise.all([
    supabase.from('assessment_questions').insert({
      assessment_id: assessment.id, question_id: questionId,
      subject: session.current_subject, question_order: session.question_index,
    }),
    usedPrefetch && supabase.from('assessment_sessions')
      .update({ prefetched_question: null, updated_at: new Date().toISOString() })
      .eq('assessment_id', assessment.id),
    assessment.status === 'pending' && supabase.from('assessments')
      .update({ status: 'in_progress', started_at: new Date().toISOString() }).eq('id', assessment.id),
  ])
}

function guestAgeToDob(age: number): string {
  const d = new Date()
  d.setFullYear(d.getFullYear() - age)
  return d.toISOString().slice(0, 10)
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function handleAcademicQuestion(id: string, supabase: any, assessment: any, child: any, session: any) {
  if (session.question_index >= QUESTIONS_PER_SUBJECT) {
    const nextSubjectIndex = session.subject_index + 1
    if (nextSubjectIndex >= SUBJECTS.length) return NextResponse.json({ completed: true })

    // Score the subject just finished (same maths as the final report) so the
    // break screen can reveal it as a reward.
    const completedSubject = session.current_subject as Subject
    const s = session.subject_scores?.[completedSubject] as
      | { correct: number; total: number; responses: { difficulty: number; correct: boolean }[] }
      | undefined
    const subjectStandardized = thetaToStandardized(estimateTheta(s?.responses ?? []))
    const subjectPercentage = s && s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0

    const nextSubject = SUBJECTS[nextSubjectIndex]
    const age = Math.floor((Date.now() - new Date(child.date_of_birth).getTime()) / (365.25 * 24 * 60 * 60 * 1000))

    await supabase.from('assessment_sessions').update({
      current_subject: nextSubject,
      subject_index: nextSubjectIndex,
      question_index: 0,
      completed_subjects: [...session.completed_subjects, session.current_subject],
      updated_at: new Date().toISOString(),
    }).eq('assessment_id', id)

    return NextResponse.json({
      subject_break: true,
      next_subject: nextSubject,
      completed_subject: completedSubject,
      subject_standardized: subjectStandardized,
      subject_percentage: subjectPercentage,
      age,
    })
  }

  const prefetch = session.prefetched_question
  const hasPrefetch = prefetch?.subject === session.current_subject && prefetch?.difficulty === session.difficulty_level
  const isFirst = session.subject_index === 0 && session.question_index === 0

  // If this question slot was already generated (e.g. user refreshed while on
  // the interstitial), return the existing unanswered question. The UNIQUE
  // constraint on (assessment_id, subject, question_order) guarantees at most
  // one row per slot — no ordering needed.
  const [{ data: existingEntry }, { data: usedQuestions }] = await Promise.all([
    supabase
      .from('assessment_questions')
      .select('question_id, questions(*)')
      .eq('assessment_id', id)
      .eq('question_order', session.question_index)
      .eq('subject', session.current_subject)
      .is('selected_answer', null)
      .maybeSingle(),
    // Only needed when a question has to be written: the AI is told what to avoid.
    hasPrefetch || isFirst
      ? { data: null }
      : supabase.from('assessment_questions').select('subject, questions(topic, question_text)').eq('assessment_id', id),
  ])

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const existingQuestion = (existingEntry as any)?.questions
  if (existingQuestion) {
    if (assessment.status === 'pending') {
      await supabase.from('assessments')
        .update({ status: 'in_progress', started_at: new Date().toISOString() }).eq('id', id)
    }
    const age = Math.floor((Date.now() - new Date(child.date_of_birth).getTime()) / (365.25 * 24 * 60 * 60 * 1000))
    const { correct_answer: _ca, ...safeExisting } = existingQuestion
    void _ca
    return NextResponse.json({
      question: safeExisting,
      session: {
        current_subject: session.current_subject, subject_index: session.subject_index,
        question_index: session.question_index, difficulty_level: session.difficulty_level,
        completed_subjects: session.completed_subjects,
      },
      age,
    })
  }

  if (hasPrefetch) {
    await recordQuestion(supabase, assessment, session, prefetch.question.id, true)
    const age = Math.floor((Date.now() - new Date(child.date_of_birth).getTime()) / (365.25 * 24 * 60 * 60 * 1000))
    return NextResponse.json({
      question: prefetch.question,
      session: {
        current_subject: session.current_subject, subject_index: session.subject_index,
        question_index: session.question_index, difficulty_level: session.difficulty_level,
        completed_subjects: session.completed_subjects,
      },
      age,
    })
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const usedTopics = usedQuestions?.filter((q: any) => q.subject === session.current_subject).map((q: any) => q.questions?.topic).filter(Boolean) as string[] ?? []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const usedTexts = usedQuestions?.map((q: any) => q.questions?.question_text).filter(Boolean) as string[] ?? []

  const age = Math.floor((Date.now() - new Date(child.date_of_birth).getTime()) / (365.25 * 24 * 60 * 60 * 1000))
  const locale = toAssessmentLocale(assessment.locale)
  const questionData = (isFirst ? pickFirstQuestion(locale, session.difficulty_level, age) : null)
    ?? await generateQuestion(session.current_subject as Subject, age, session.difficulty_level, usedTopics, usedTexts, locale)

  const { data: question, error: qError } = await supabase.from('questions').insert(questionData).select().single()
  if (qError) return NextResponse.json({ error: qError.message }, { status: 500 })

  await recordQuestion(supabase, assessment, session, question.id, false)

  const { correct_answer, ...safeQuestion } = question
  void correct_answer
  return NextResponse.json({
    question: safeQuestion,
    session: {
      current_subject: session.current_subject, subject_index: session.subject_index,
      question_index: session.question_index, difficulty_level: session.difficulty_level,
      completed_subjects: session.completed_subjects,
    },
    age,
  })
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function handleInternshipQuestion(id: string, supabase: any, assessment: any, _child: any, session: any, _userId: string) {
  const isUniversity = assessment.assessment_type === 'internship_university'

  let track: InternshipTrack | undefined
  if (isUniversity) {
    const { data: uProfile } = await supabase
      .from('university_profiles').select('track_preference').eq('assessment_id', id).single()
    if (!uProfile) return NextResponse.json({ error: 'Profile not found' }, { status: 404 })
    track = uProfile.track_preference as InternshipTrack
  } else {
    const { data: profile } = await supabase
      .from('internship_profiles').select('track_preferences, admin_assigned_track').eq('assessment_id', id).single()
    if (!profile) return NextResponse.json({ error: 'Profile not found' }, { status: 404 })
    track = (profile.admin_assigned_track ?? profile.track_preferences?.[0]) as InternshipTrack
  }

  if (!track) return NextResponse.json({ error: 'No track assigned' }, { status: 400 })

  const subjects = getInternshipSubjects(track)
  const currentSubject = session.current_subject as InternshipSubject
  const questionsForSubject = INTERNSHIP_QUESTIONS_PER_SUBJECT[currentSubject] ?? 10

  if (session.question_index >= questionsForSubject) {
    const nextSubjectIndex = session.subject_index + 1
    if (nextSubjectIndex >= subjects.length) return NextResponse.json({ completed: true })
    const nextSubject = subjects[nextSubjectIndex]
    await supabase.from('assessment_sessions').update({
      current_subject: nextSubject, subject_index: nextSubjectIndex,
      question_index: 0, difficulty_level: 5,
      completed_subjects: [...(session.completed_subjects ?? []), currentSubject],
      updated_at: new Date().toISOString(),
    }).eq('assessment_id', id)
    return NextResponse.json({ subject_break: true, next_subject: nextSubject, track })
  }

  // After a refresh, show the same question again. A second question for this slot
  // would be refused by the database, and the student's answer would not be recorded.
  const { data: existingEntry } = await supabase
    .from('assessment_questions')
    .select('question_id, questions(*)')
    .eq('assessment_id', id)
    .eq('subject', currentSubject)
    .eq('question_order', session.question_index)
    .is('selected_answer', null)
    .maybeSingle()

  if (existingEntry?.questions) {
    if (assessment.status === 'pending') {
      await supabase.from('assessments')
        .update({ status: 'in_progress', started_at: new Date().toISOString() }).eq('id', id)
    }
    const { correct_answer: _ca, ...safeExisting } = existingEntry.questions
    void _ca
    return NextResponse.json({
      question: safeExisting,
      session: {
        current_subject: currentSubject, subject_index: session.subject_index,
        question_index: session.question_index, difficulty_level: session.difficulty_level,
        completed_subjects: session.completed_subjects ?? [],
      },
      track,
    })
  }

  const prefetch = session.prefetched_question
  if (prefetch?.subject === currentSubject && prefetch?.difficulty === session.difficulty_level) {
    await recordQuestion(supabase, assessment, session, prefetch.question.id, true)
    return NextResponse.json({
      question: prefetch.question,
      session: {
        current_subject: currentSubject, subject_index: session.subject_index,
        question_index: session.question_index, difficulty_level: session.difficulty_level,
        completed_subjects: session.completed_subjects ?? [],
      },
      track,
    })
  }

  const { data: allQuestions } = await supabase
    .from('assessment_questions').select('questions(question_text, options, subject)').eq('assessment_id', id)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const usedTexts = allQuestions?.map((q: any) => q.questions?.question_text).filter(Boolean) as string[] ?? []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const usedInterestOptions: string[][] = currentSubject === 'interest_profile'
    ? (allQuestions ?? [])
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .filter((q: any) => q.questions?.subject === 'interest_profile' && Array.isArray(q.questions?.options))
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((q: any) => (q.questions.options as { text: string }[]).map((o) => o.text))
    : []

  const locale = toAssessmentLocale(assessment.locale)
  const isFirst = session.subject_index === 0 && session.question_index === 0
  const questionData = (isFirst ? pickInternshipFirstQuestion(session.difficulty_level, isUniversity, locale) : null)
    ?? await generateInternshipQuestion(currentSubject, track, session.difficulty_level, usedTexts, usedInterestOptions, isUniversity, locale)

  const { data: question, error: qError } = await supabase.from('questions').insert({
    subject: currentSubject, topic: questionData.topic, difficulty: questionData.difficulty,
    age_min: 14, age_max: 18, question_text: questionData.question_text,
    options: questionData.options, correct_answer: questionData.correct_answer,
    explanation: questionData.explanation,
  }).select().single()

  if (qError) return NextResponse.json({ error: qError.message }, { status: 500 })

  await recordQuestion(supabase, assessment, session, question.id, false)

  const { correct_answer, ...safeQuestion } = question
  void correct_answer
  return NextResponse.json({
    question: safeQuestion,
    session: {
      current_subject: currentSubject, subject_index: session.subject_index,
      question_index: session.question_index, difficulty_level: session.difficulty_level,
      completed_subjects: session.completed_subjects ?? [],
    },
    track,
  })
}
