import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { sendGuestResultsEmail } from '@/lib/email'
import { getAssessmentStrings } from '@/lib/assessment-i18n'
import { guestBandLabel } from '@/lib/assessment-i18n/format'
import { assessmentPaths, claimHref, toAssessmentLocale } from '@/lib/assessment-i18n/locales'

export async function POST(req: NextRequest) {
  const { email, assessmentId, guestToken } = await req.json()

  if (!email || !assessmentId || !guestToken) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const supabase = createAdminClient()
  const { data: assessment } = await supabase
    .from('assessments')
    .select('*')
    .eq('id', assessmentId)
    .eq('guest_token', guestToken)
    .single()

  if (!assessment) {
    return NextResponse.json({ error: 'Assessment not found' }, { status: 404 })
  }
  if (assessment.status !== 'completed') {
    return NextResponse.json({ error: 'Assessment not completed' }, { status: 400 })
  }

  const { data: result } = await supabase
    .from('results')
    .select('standardized_score')
    .eq('assessment_id', assessmentId)
    .single()

  const overallScore = result?.standardized_score ?? 100
  const locale = toAssessmentLocale(assessment.locale)
  const t = getAssessmentStrings(locale)
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eduentry.com'
  const resultsUrl  = `${siteUrl}/academic-assessment/results/${assessmentId}?token=${encodeURIComponent(guestToken)}`
  const registerUrl = `${siteUrl}${claimHref(assessmentPaths(locale).register, assessmentId, guestToken)}`

  await sendGuestResultsEmail({
    to: email,
    guestName: assessment.guest_name ?? t.yourChild,
    overallScore,
    scoreLabel: guestBandLabel(t, overallScore),
    resultsUrl,
    registerUrl,
    locale,
  })

  await supabase
    .from('assessments')
    .update({ guest_email: email, reminder_sent_at: new Date().toISOString() })
    .eq('id', assessmentId)

  return NextResponse.json({ ok: true })
}
