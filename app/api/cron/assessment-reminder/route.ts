import { after, NextRequest, NextResponse } from 'next/server'
import { sendAcademicReminderEmail, sendInternshipReminderEmail, sendNoChildReminderEmail, sendNoAssessmentReminderEmail, sendGuestResumeReminderEmail } from '@/lib/email'
import { getAssessmentStrings } from '@/lib/assessment-i18n'
import { assessmentPaths, claimHref, toAssessmentLocale } from '@/lib/assessment-i18n/locales'
import { runHealthCheck } from '@/lib/health-check'
import { createAdminClient } from '@/lib/supabase/admin'

const DAY = 24 * 60 * 60 * 1000
/** "You have not started" emails go only to people who signed up, or opened a test, this recently. */
const NOT_STARTED_DAYS = 14

type Db = ReturnType<typeof createAdminClient>
interface Failure { kind: string; id: string; error: string }
interface Test {
  id: string; child_id: string; status: string; assessment_type: string | null; locale?: string | null
  created_at: string; started_at: string | null; completed_at: string | null
  reminder_count: number | null; reminder_sent_at: string | null
  children: { name: string; parent_id: string | null; student_user_id: string | null } | null
}

const isApplicant = (t: Test) => t.assessment_type === 'internship' || t.assessment_type === 'internship_university'
const daysSince = (date: string, now: Date) => Math.floor((now.getTime() - new Date(date).getTime()) / DAY)

/** Error text for the History page, without email addresses. */
const reason = (err: unknown) =>
  (err instanceof Error ? err.message : String(err)).replace(/[^\s"'<>(),:]+@[^\s"'<>(),:]+/g, '[email]').slice(0, 300)

/** Which reminder is due for a started test: 1 a day after the start, 2 a week later, 3 eight days after that. */
function dueReminder(t: Test, now: Date): 1 | 2 | 3 | null {
  const count = t.reminder_count ?? 0
  if (count === 0) return t.started_at && daysSince(t.started_at, now) >= 1 ? 1 : null
  const waited = t.reminder_sent_at ? daysSince(t.reminder_sent_at, now) : 0
  if (count === 1) return waited >= 7 ? 2 : null
  if (count === 2) return waited >= 8 ? 3 : null
  return null
}

/** True when the same child finished, or went on with, another test of the same kind, so nobody needs reminding. */
function isReplaced(t: Test, all: Test[]): boolean {
  const others = all.filter((o) => o.id !== t.id && o.child_id === t.child_id && o.assessment_type === t.assessment_type)
  const since = t.status === 'pending' ? t.created_at : t.started_at ?? t.created_at
  return others.some((o) => {
    if (o.status === 'completed') return (o.completed_at ?? o.created_at) > since
    if (o.status === 'in_progress') return t.status === 'pending' || (o.started_at ?? o.created_at) > since
    return t.status === 'pending' && o.created_at > since
  })
}

async function contact(db: Db, userId: string | null) {
  if (!userId) return null
  const { data, error } = await db.auth.admin.getUserById(userId)
  if (error) throw new Error(`Could not read the account: ${error.message}`)
  const { email, user_metadata: meta } = data.user
  if (!email) return null
  const name: string = meta?.full_name?.trim().split(' ')[0] || email.split('@')[0]
  return { email, name, locale: toAssessmentLocale(meta?.locale), isStudent: meta?.account_type === 'student' }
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

  // The daily check that tests work shares this schedule. It runs even if the reminders fail.
  after(async () => { await runHealthCheck() })

  const db = createAdminClient()
  const now = new Date()
  const nowIso = now.toISOString()
  const dayAgo = new Date(now.getTime() - DAY).toISOString()
  const recently = new Date(now.getTime() - NOT_STARTED_DAYS * DAY).toISOString()

  const failures: Failure[] = []
  const fail = (kind: string, id: string, err: unknown) => {
    failures.push({ kind, id, error: reason(err) })
    console.error(`[cron/assessment-reminder] ${kind} ${id}`, reason(err))
  }

  /**
   * Records the reminder first and sends it second, so that a failed record can never cause the same
   * email every day. If sending fails, the record is put back and the next run tries again.
   */
  async function deliver(
    kind: string,
    table: 'assessments' | 'profiles' | 'children',
    id: string,
    record: Record<string, unknown>,
    before: Record<string, unknown>,
    send: () => Promise<void>,
  ): Promise<boolean> {
    // Matching the old values means two runs at the same time cannot both send.
    let claim = db.from(table).update(record).eq('id', id)
    for (const [column, value] of Object.entries(before)) claim = value === null ? claim.is(column, null) : claim.eq(column, value)
    const { data, error } = await claim.select('id')
    if (error) { fail(kind, id, `Not sent, the reminder could not be recorded: ${error.message}`); return false }
    if (!data.length) return false
    try {
      await send()
      return true
    } catch (err) {
      fail(kind, id, err)
      const { error: undoError } = await db.from(table).update(before).eq('id', id)
      if (undoError) fail(kind, id, `Will not be tried again, the record could not be put back: ${undoError.message}`)
      return false
    }
  }

  let sent = 0, skipped = 0, notStartedSent = 0, guestSent = 0, noChildSent = 0, noAssessmentSent = 0

  if (!process.env.RESEND_API_KEY) {
    fail('setup', '', 'RESEND_API_KEY is missing, so no email was sent')
  } else {
    // ── Tests of signed-in families and applicants ────────────────────────────
    const columns = '*, children (name, parent_id, student_user_id)'
    const [started, opened] = await Promise.all([
      db.from('assessments').select(columns).eq('status', 'in_progress').lt('reminder_count', 3).not('child_id', 'is', null),
      db.from('assessments').select(columns).eq('status', 'pending').eq('reminder_count', 0).is('reminder_sent_at', null)
        .not('child_id', 'is', null).lt('created_at', dayAgo).gte('created_at', recently),
    ])
    if (started.error) fail('unfinished tests', '', started.error.message)
    if (opened.error) fail('tests not started', '', opened.error.message)

    const dueStarted = ((started.data ?? []) as Test[]).filter((t) => dueReminder(t, now) || (skipped++, false))
    const due = [...dueStarted, ...((opened.data ?? []) as Test[])]

    const others: Test[] = []
    const childIds = [...new Set(due.map((t) => t.child_id))]
    let othersKnown = true
    for (let i = 0; i < childIds.length; i += 100) {
      const { data, error } = await db.from('assessments').select('*').in('child_id', childIds.slice(i, i + 100))
      if (error) { fail('other tests', '', error.message); othersKnown = false; break }
      others.push(...(data as Test[]))
    }

    for (const t of othersKnown ? due : []) {
      if (isReplaced(t, others)) { skipped++; continue }
      const step = t.status === 'pending' ? 0 : dueReminder(t, now)!
      const kind = step === 0 ? 'test not started' : `reminder ${step}`
      try {
        // Applicants get their own email. For a child, the parent gets it.
        const to = await contact(db, (isApplicant(t) ? t.children?.student_user_id : null) ?? t.children?.parent_id ?? null)
        if (!to || !t.children) { skipped++; continue }
        const child = t.children
        const locale = toAssessmentLocale(t.locale)
        // Step 0 leaves the count at 0, so the three reminders still follow once the test is started.
        const ok = await deliver(kind, 'assessments', t.id,
          { reminder_sent_at: nowIso, reminder_count: step },
          { reminder_sent_at: t.reminder_sent_at, reminder_count: t.reminder_count ?? 0 },
          () => {
            if (isApplicant(t)) return sendInternshipReminderEmail({ to: to.email, name: to.name, assessmentId: t.id, step, locale })
            const names = { to: to.email, parentName: to.name, childName: child.name, assessmentId: t.id, locale }
            return step === 0 ? sendNoAssessmentReminderEmail(names) : sendAcademicReminderEmail({ ...names, reminderNumber: step })
          })
        if (ok && step === 0) notStartedSent++
        else if (ok) sent++
      } catch (err) {
        fail(kind, t.id, err)
      }
    }

    // ── Guests who left an email address and did not finish: one reminder ─────
    const guests = await db.from('assessments').select('*')
      .eq('status', 'in_progress').is('child_id', null).not('guest_email', 'is', null)
      .eq('reminder_count', 0).lt('started_at', dayAgo)
    if (guests.error) fail('guest tests', '', guests.error.message)

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eduentry.com'
    for (const a of guests.data ?? []) {
      const locale = toAssessmentLocale(a.locale)
      const ok = await deliver('guest reminder', 'assessments', a.id,
        { reminder_sent_at: nowIso, reminder_count: 1 },
        { reminder_sent_at: a.reminder_sent_at, reminder_count: 0 },
        () => sendGuestResumeReminderEmail({
          to: a.guest_email,
          guestName: a.guest_name ?? getAssessmentStrings(locale).yourChild,
          resumeUrl: `${siteUrl}/assessment/${a.id}/question?token=${encodeURIComponent(a.guest_token)}`,
          claimUrl: `${siteUrl}${claimHref(assessmentPaths(locale).register, a.id, a.guest_token)}`,
          locale,
        }))
      if (ok) guestSent++
    }

    // ── Parents who signed up and never added a child: one reminder ───────────
    const profiles = await db.from('profiles').select('id')
      .is('no_child_reminder_sent_at', null).lt('created_at', dayAgo).gte('created_at', recently)
    if (profiles.error) fail('new accounts', '', profiles.error.message)

    for (const { id } of profiles.data ?? []) {
      try {
        // A student who applied has a record too, linked by student_user_id.
        const { count, error } = await db.from('children').select('id', { count: 'exact', head: true })
          .or(`parent_id.eq.${id},student_user_id.eq.${id}`)
        if (error || count === null) throw new Error(`Could not count the children: ${error?.message || 'no answer'}`)
        if (count > 0) continue
        const to = await contact(db, id)
        // Students register through the application forms, and this email is for parents.
        if (!to || to.isStudent) continue
        if (await deliver('no child added', 'profiles', id, { no_child_reminder_sent_at: nowIso }, { no_child_reminder_sent_at: null },
          () => sendNoChildReminderEmail({ to: to.email, name: to.name, locale: to.locale }))) noChildSent++
      } catch (err) {
        fail('no child added', id, err)
      }
    }

    // ── Children added without any test: one reminder ─────────────────────────
    const children = await db.from('children').select('id, name, parent_id')
      .is('no_assessment_reminder_sent_at', null).lt('created_at', dayAgo).gte('created_at', recently)
    if (children.error) fail('new children', '', children.error.message)

    for (const child of children.data ?? []) {
      try {
        const { count, error } = await db.from('assessments').select('id', { count: 'exact', head: true }).eq('child_id', child.id)
        if (error || count === null) throw new Error(`Could not count the tests: ${error?.message || 'no answer'}`)
        if (count > 0) continue
        const to = await contact(db, child.parent_id)
        if (!to) continue
        if (await deliver('no test yet', 'children', child.id, { no_assessment_reminder_sent_at: nowIso }, { no_assessment_reminder_sent_at: null },
          () => sendNoAssessmentReminderEmail({ to: to.email, parentName: to.name, childName: child.name, locale: to.locale }))) noAssessmentSent++
      } catch (err) {
        fail('no test yet', child.id, err)
      }
    }
  }

  const failed = failures.length
  const result = { sent, skipped, notStartedSent, guestSent, noChildSent, noAssessmentSent, failed }
  console.log('[cron/assessment-reminder]', JSON.stringify(result))

  // Shown to admins under History.
  const emails = sent + notStartedSent + guestSent + noChildSent + noAssessmentSent
  const { error: logError } = await db.from('cron_logs').insert({
    job: 'assessment-reminder', submitted: emails, total: emails + failed, failed,
    errors: failed ? failures.slice(0, 50) : null, duration_ms: Date.now() - now.getTime(),
  })
  if (logError) console.error('[cron/assessment-reminder] could not write the log', logError.message)

  return NextResponse.json({ ...result, errors: [...new Set(failures.map((f) => `${f.kind}: ${f.error}`))] })
}
