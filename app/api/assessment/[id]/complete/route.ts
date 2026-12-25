import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { computeResults, computeOverallScore, estimateTheta } from '@/lib/assessment/adaptive'
import { computeTrackFit } from '@/lib/claude/internship-questions'
import { withOverloadRetry } from '@/lib/claude/questions'
import { sendResultsEmail, sendInternshipAdminAlertEmail } from '@/lib/email'
import { getReadinessTier, INTERNSHIP_TRACK_LABELS, InternshipTrack } from '@/types'
import { createAdminClient } from '@/lib/supabase/admin'
import { getAdminEmails, isAdminEmail } from '@/lib/admin'
import { getAssessmentStrings } from '@/lib/assessment-i18n'
import { bandIndex } from '@/lib/assessment-i18n/format'
import { toAssessmentLocale } from '@/lib/assessment-i18n/locales'
import { anthropic } from '@/lib/claude/client'
import { LANGUAGE_NAMES, isInLanguage, isTranslated } from '@/lib/claude/language'
import { INTERNSHIP_STRINGS } from '@/lib/internship-i18n/test'
import { FORMS } from '@/lib/internship-i18n/forms'
import { fmt } from '@/lib/assessment-i18n/format'

function thetaToInternship(theta: number): number {
  return Math.max(0, Math.min(100, Math.round(50 + theta * 12.5)))
}

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    const cookieStore = await cookies()
    const guestToken = cookieStore.get('ac_tok')?.value ?? _request.headers.get('x-guest-token') ?? undefined

    if (!user && !guestToken) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const isAdmin = !!user && isAdminEmail(user.email)
    const db = createAdminClient()

    const { data: assessment } = await db
      .from('assessments')
      .select('*, children(parent_id, student_user_id, name, date_of_birth)')
      .eq('id', id)
      .single()

    if (!assessment) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    const isGuest = !assessment.child_id && !!assessment.guest_token
    const isUniversity = assessment.assessment_type === 'internship_university'
    const isInternship = assessment.assessment_type === 'internship' || isUniversity

    if (isGuest) {
      if (!guestToken || assessment.guest_token !== guestToken) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }
    } else {
      if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      const child = assessment.children as { parent_id: string; student_user_id: string | null }
      const authorized = isAdmin || (isInternship
        ? child.parent_id === user.id || child.student_user_id === user.id
        : child.parent_id === user.id)
      if (!authorized) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: session } = await db
      .from('assessment_sessions').select('*').eq('assessment_id', id).single()
    if (!session) return NextResponse.json({ error: 'Session not found' }, { status: 404 })

    if (isGuest) {
      const guestChild = { name: assessment.guest_name ?? 'Child', date_of_birth: '', parent_id: '', student_user_id: null }
      return await handleAcademicComplete(id, db, assessment, guestChild, session, null, true)
    }

    const child = assessment.children as {
      parent_id: string; student_user_id: string | null; name: string; date_of_birth: string
    }

    if (isInternship) {
      return await handleInternshipComplete(id, db, assessment, child, session, isUniversity)
    }
    // An admin who force-completes must not receive the parent's results email.
    const emailTo = child.parent_id === user!.id ? user : null
    return await handleAcademicComplete(id, db, assessment, child, session, emailTo, false)
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[assessment/complete]', message)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function handleAcademicComplete(id: string, supabase: any, assessment: any, child: any, session: any, user: any, isGuest = false) {
  const allScores = session.subject_scores || {}
  const subjectResults = computeResults(allScores)
  const { overall_score, standardized_score } = computeOverallScore(subjectResults)

  const { data: result, error: resultError } = await supabase.from('results').upsert({
    assessment_id: id, child_id: assessment.child_id ?? null,
    overall_score, standardized_score, subject_scores: subjectResults,
  }, { onConflict: 'assessment_id' }).select().single()

  if (resultError) return NextResponse.json({ error: resultError.message }, { status: 500 })

  await supabase.from('assessments')
    .update({ status: 'completed', completed_at: new Date().toISOString() }).eq('id', id)

  if (!isGuest && user?.email) {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eduentry.com'
    sendResultsEmail({
      to: user.email,
      childName: child.name,
      overallScore: standardized_score,
      scoreLabel: getAssessmentStrings(assessment.locale).bands[bandIndex(standardized_score)],
      resultsUrl: `${siteUrl}/assessment/${id}/results`,
      locale: toAssessmentLocale(assessment.locale),
    }).catch(() => {})
  }

  return NextResponse.json({ result_id: result.id, is_guest: isGuest })
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function handleInternshipComplete(id: string, supabase: any, assessment: any, child: any, session: any, isUniversity: boolean) {
  const { data: row } = await supabase
    .from(isUniversity ? 'university_profiles' : 'internship_profiles')
    .select(isUniversity
      ? 'track_preference, university_name, year_group'
      : 'track_preferences, admin_assigned_track, school_name, year_group')
    .eq('assessment_id', id).single()
  const profile = row && (isUniversity
    ? { ...row, school_name: row.university_name, track_preferences: [row.track_preference] }
    : row)

  const subjectScores = session.subject_scores ?? {}

  const aptitudeResponses = [
    ...(subjectScores['aptitude_verbal']?.responses ?? []),
    ...(subjectScores['aptitude_math']?.responses ?? []),
  ]
  const aptitudeScore = thetaToInternship(estimateTheta(aptitudeResponses))

  const domainKey = Object.keys(subjectScores).find((k) => k.startsWith('domain_'))
  const domainData = domainKey ? subjectScores[domainKey] : null
  const domainScore = domainData?.total > 0 ? Math.round((domainData.correct / domainData.total) * 100) : 0

  const ssData = subjectScores['soft_skills']
  const softSkillsScore = ssData?.total > 0 ? Math.round((ssData.correct / ssData.total) * 100) : 0

  const ipData = subjectScores['interest_profile']
  const trackCounts: Record<string, number> = ipData?.track_counts ?? {}
  const trackFit = computeTrackFit(trackCounts, ipData?.total ?? 0)

  const overall = Math.round(aptitudeScore * 0.3 + domainScore * 0.35 + softSkillsScore * 0.35)
  const tier = getReadinessTier(overall)

  const track = (profile?.admin_assigned_track ?? profile?.track_preferences?.[0] ?? 'general') as InternshipTrack
  const trackLabel = track.replace('_', ' ')

  const locale = toAssessmentLocale(assessment.locale)
  const fallback = fmt(INTERNSHIP_STRINGS[locale].summaryFallback, { track: FORMS[locale].school.trackNames[track] ?? trackLabel })

  // The privacy policy says names, schools and personal statements never go to the AI.
  const summaryPrompt = `You are writing a personalised assessment summary for a ${isUniversity ? 'university' : 'high school'} student's internship application report.

Track: ${trackLabel}
Readiness tier: ${tier}
Aptitude score: ${aptitudeScore}/100
Domain knowledge score: ${domainScore}/100
Workplace skills score: ${softSkillsScore}/100
Overall score: ${overall}/100

Write a warm, encouraging, and professional 2-3 sentence summary appropriate for ${isUniversity ? 'the student' : 'both the student and their parent'} to read. Focus on strengths and potential. Do not mention specific numeric scores — only describe qualities and readiness level. You do not know the student's name: write "the student", and never use a placeholder. End with one forward-looking sentence about the student's potential.${isTranslated(locale) ? ` Write the whole summary in ${LANGUAGE_NAMES[locale]}, in natural wording, and refer to "the student" in that language. Do not add a title or any English text.` : ''}`

  let aiSummary = ''
  try {
    const msg = await withOverloadRetry(() =>
      anthropic.messages.create({ model: 'claude-sonnet-4-6', max_tokens: isTranslated(locale) ? 800 : 300, messages: [{ role: 'user', content: summaryPrompt }] })
    )
    aiSummary = msg.content[0].type === 'text' ? msg.content[0].text.trim() : ''
    if (!aiSummary || msg.stop_reason === 'max_tokens' || !isInLanguage(aiSummary, locale)) aiSummary = fallback
  } catch {
    aiSummary = fallback
  }

  const internshipScores = { aptitude: aptitudeScore, domain: domainScore, soft_skills: softSkillsScore, overall, tier, track_fit: trackFit }

  const { data: result, error: resultError } = await supabase.from('results').upsert({
    assessment_id: id, child_id: assessment.child_id,
    overall_score: overall, standardized_score: overall,
    subject_scores: internshipScores, ai_summary: aiSummary,
  }, { onConflict: 'assessment_id' }).select().single()

  if (resultError) return NextResponse.json({ error: resultError.message }, { status: 500 })

  await supabase.from('assessments')
    .update({ status: 'completed', completed_at: new Date().toISOString() }).eq('id', id)

  void sendInternshipAdminAlertEmail({
    adminEmails: getAdminEmails(), event: 'completed', kind: isUniversity ? 'university' : 'school', applicantName: child.name,
    track: INTERNSHIP_TRACK_LABELS[track] ?? trackLabel, school: profile?.school_name ?? 'Unknown', assessmentId: id, score: overall,
  })

  return NextResponse.json({ result_id: result.id, tier, overall })
}
