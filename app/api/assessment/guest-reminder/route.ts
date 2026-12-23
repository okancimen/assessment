import { NextRequest, NextResponse } from 'next/server'
import { sendGuestResumeReminderEmail } from '@/lib/email'
import { createAdminClient } from '@/lib/supabase/admin'
import { getAssessmentStrings } from '@/lib/assessment-i18n'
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

  const locale = toAssessmentLocale(assessment.locale)
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eduentry.com'
  const resumeUrl = `${siteUrl}/assessment/${assessmentId}/question?token=${encodeURIComponent(guestToken)}`
  const claimUrl = `${siteUrl}${claimHref(assessmentPaths(locale).register, assessmentId, guestToken)}`

  await sendGuestResumeReminderEmail({
    to: email,
    guestName: assessment.guest_name ?? getAssessmentStrings(locale).yourChild,
    resumeUrl,
    claimUrl,
    locale,
  })

  await supabase
    .from('assessments')
    .update({ guest_email: email, reminder_sent_at: new Date().toISOString() })
    .eq('id', assessmentId)

  return NextResponse.json({ ok: true })
}
