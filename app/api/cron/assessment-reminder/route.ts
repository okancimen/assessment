import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { sendAcademicReminderEmail, sendInternshipReminderEmail, sendNoChildReminderEmail, sendNoAssessmentReminderEmail, sendGuestResumeReminderEmail } from '@/lib/email'
import { getAssessmentStrings } from '@/lib/assessment-i18n'
import { assessmentPaths, claimHref, toAssessmentLocale } from '@/lib/assessment-i18n/locales'

// Supabase admin client — bypasses RLS to read all in-progress assessments
function adminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )
}

function daysBetween(a: string, b: Date): number {
  return Math.floor((b.getTime() - new Date(a).getTime()) / (1000 * 60 * 60 * 24))
}

export async function GET(req: NextRequest) {
  // Verify cron secret — accept via Authorization header or ?secret= query param
  const authHeader = req.headers.get('authorization')
  const querySecret = req.nextUrl.searchParams.get('secret')
  const cronSecret = process.env.CRON_SECRET
  const valid = cronSecret && (
    authHeader === `Bearer ${cronSecret}` ||
    querySecret === cronSecret
  )
  if (!valid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = adminClient()
  const now = new Date()

  // Fetch all in-progress assessments that haven't hit the 3-reminder cap
  const { data: assessments, error } = await supabase
    .from('assessments')
    .select(`
      *,
      children (
        name, parent_id,
        student_user_id
      )
    `)
    .eq('status', 'in_progress')
    .lt('reminder_count', 3)
    .not('child_id', 'is', null)

  if (error) {
    console.error('[cron/assessment-reminder] fetch error', error.message)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  let failed = 0 // emails that could not be sent, of every kind
  let sent = 0
  let skipped = 0

  for (const a of assessments ?? []) {
    const daysSinceStart    = daysBetween(a.started_at, now)
    const daysSinceReminder = a.reminder_sent_at ? daysBetween(a.reminder_sent_at, now) : null
    const count: number     = a.reminder_count ?? 0

    // Determine if this assessment is due a reminder
    // Reminder 1: 1+ day after start, never reminded
    // Reminder 2: 7+ days since last reminder
    // Reminder 3: 15+ days since last reminder (but reminder 2 must have been sent first)
    const isDue =
      (count === 0 && daysSinceStart >= 1) ||
      (count === 1 && daysSinceReminder !== null && daysSinceReminder >= 7) ||
      (count === 2 && daysSinceReminder !== null && daysSinceReminder >= 8) // 7+8 = 15 days from reminder 2

    if (!isDue) { skipped++; continue }

    const nextCount = (count + 1) as 1 | 2 | 3
    const child = (a.children as unknown) as { name: string; parent_id: string; student_user_id: string | null }

    try {
      if (a.assessment_type === 'internship' || a.assessment_type === 'internship_university') {
        // For internship: email the student directly (student_user_id) if self-registered,
        // otherwise fall back to parent
        const recipientId = child.student_user_id ?? child.parent_id
        const { data: userData } = await supabase.auth.admin.getUserById(recipientId)
        const email = userData?.user?.email
        const name  = userData?.user?.user_metadata?.full_name?.split(' ')[0]
                   ?? userData?.user?.email?.split('@')[0]
                   ?? 'there'
        if (!email) { skipped++; continue }

        await sendInternshipReminderEmail({
          to: email,
          name,
          assessmentId: a.id,
          reminderNumber: nextCount,
        })
      } else {
        // Academic: email the parent
        const { data: userData } = await supabase.auth.admin.getUserById(child.parent_id)
        const email      = userData?.user?.email
        const parentName = userData?.user?.user_metadata?.full_name?.split(' ')[0]
                        ?? userData?.user?.email?.split('@')[0]
                        ?? 'there'
        if (!email) { skipped++; continue }

        await sendAcademicReminderEmail({
          to: email,
          parentName,
          childName: child.name,
          assessmentId: a.id,
          reminderNumber: nextCount,
          locale: toAssessmentLocale(a.locale),
        })
      }

      // Update reminder tracking
      await supabase
        .from('assessments')
        .update({
          reminder_sent_at: now.toISOString(),
          reminder_count:   nextCount,
        })
        .eq('id', a.id)

      sent++
    } catch (err) {
      failed++
      console.error(`[cron/assessment-reminder] failed for ${a.id}`, err)
      skipped++
    }
  }

  // ── Guest assessment reminders ────────────────────────────────────────────
  // In-progress guest sessions with an email captured (via Q1 banner) but no
  // cron reminder sent yet, started more than 24h ago.
  let guestSent = 0

  const { data: guestAssessments } = await supabase
    .from('assessments')
    .select('*')
    .eq('status', 'in_progress')
    .is('child_id', null)
    .not('guest_email', 'is', null)
    .eq('reminder_count', 0)
    .lt('started_at', new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString())

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eduentry.com'

  for (const a of guestAssessments ?? []) {
    const locale = toAssessmentLocale(a.locale)
    const resumeUrl = `${siteUrl}/assessment/${a.id}/question?token=${encodeURIComponent(a.guest_token)}`
    const claimUrl  = `${siteUrl}${claimHref(assessmentPaths(locale).register, a.id, a.guest_token)}`
    try {
      await sendGuestResumeReminderEmail({
        to: a.guest_email,
        guestName: a.guest_name ?? getAssessmentStrings(locale).yourChild,
        resumeUrl,
        claimUrl,
        locale,
      })
      await supabase
        .from('assessments')
        .update({ reminder_sent_at: now.toISOString(), reminder_count: 1 })
        .eq('id', a.id)
      guestSent++
    } catch (err) {
      failed++
      console.error(`[cron/assessment-reminder] guest reminder failed for ${a.id}`, err)
    }
  }

  // ── No-child onboarding reminder ──────────────────────────────────────────
  // Users who registered > 24h ago and never added a child get one email nudge.
  let noChildSent = 0

  const cutoff = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString()

  const { data: newProfiles } = await supabase
    .from('profiles')
    .select('id, email, full_name')
    .is('no_child_reminder_sent_at', null)
    .lt('created_at', cutoff)

  for (const profile of newProfiles ?? []) {
    if (!profile.email) continue

    // A student who applied has a record too, linked by student_user_id.
    const { count, error: countError } = await supabase
      .from('children')
      .select('id', { count: 'exact', head: true })
      .or(`parent_id.eq.${profile.id},student_user_id.eq.${profile.id}`)

    if (countError || (count ?? 0) > 0) continue

    // Students register through the application forms, and this email is for parents.
    const { data: account, error: accountError } = await supabase.auth.admin.getUserById(profile.id)
    if (accountError || account.user?.user_metadata?.account_type === 'student') continue

    const name = profile.full_name?.split(' ')[0] ?? 'there'
    try {
      await sendNoChildReminderEmail({ to: profile.email, name })
      await supabase
        .from('profiles')
        .update({ no_child_reminder_sent_at: now.toISOString() })
        .eq('id', profile.id)
      noChildSent++
    } catch (err) {
      failed++
      console.error(`[cron/assessment-reminder] no-child email failed for ${profile.id}`, err)
    }
  }

  // ── No-assessment reminder ─────────────────────────────────────────────────
  // Children added > 24h ago with no assessment started yet get one email nudge.
  let noAssessmentSent = 0

  const { data: unstarted } = await supabase
    .from('children')
    .select('id, name, parent_id')
    .is('no_assessment_reminder_sent_at', null)
    .lt('created_at', cutoff)

  for (const child of unstarted ?? []) {
    const { count } = await supabase
      .from('assessments')
      .select('id', { count: 'exact', head: true })
      .eq('child_id', child.id)

    if (count && count > 0) continue

    const { data: userData } = await supabase.auth.admin.getUserById(child.parent_id as string)
    const email      = userData?.user?.email
    const parentName = userData?.user?.user_metadata?.full_name?.split(' ')[0]
                    ?? userData?.user?.email?.split('@')[0]
                    ?? 'there'

    if (!email) continue

    try {
      await sendNoAssessmentReminderEmail({ to: email, parentName, childName: child.name as string })
      await supabase
        .from('children')
        .update({ no_assessment_reminder_sent_at: now.toISOString() })
        .eq('id', child.id)
      noAssessmentSent++
    } catch (err) {
      failed++
      console.error(`[cron/assessment-reminder] no-assessment email failed for child ${child.id}`, err)
    }
  }

  console.log(`[cron/assessment-reminder] sent=${sent} skipped=${skipped} guestSent=${guestSent} noChildSent=${noChildSent} noAssessmentSent=${noAssessmentSent}`)

  // Shown to admins under History.
  const emails = sent + guestSent + noChildSent + noAssessmentSent
  const { error: logError } = await supabase.from('cron_logs').insert({
    job: 'assessment-reminder', submitted: emails, total: emails + failed, failed, duration_ms: Date.now() - now.getTime(),
  })
  if (logError) console.error('[cron/assessment-reminder] could not write the log', logError.message)

  return NextResponse.json({ sent, skipped, guestSent, noChildSent, noAssessmentSent })
}
