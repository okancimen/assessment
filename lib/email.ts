import { EMAIL_STRINGS } from '@/lib/assessment-email-i18n'
import { fmt } from '@/lib/assessment-i18n/format'
import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'
import { INTERNSHIP_STRINGS } from '@/lib/internship-i18n/test'
import { GUARDIAN_MESSAGES } from '@/lib/internship-i18n/guardian'

async function sendEmail(to: string, subject: string, html: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return
  const from = process.env.EMAIL_FROM ?? 'Eduentry <noreply@eduentry.com>'
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to, subject, html }),
  })
  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(`Resend error ${res.status}: ${body}`)
  }
}

// Applicants type these themselves
function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/** Tells the admins that someone applied, or finished the test. Never throws. */
export async function sendInternshipAdminAlertEmail(opts: {
  adminEmails: string[]
  event: 'applied' | 'completed'
  kind: 'school' | 'university'
  applicantName: string
  track: string
  school: string
  assessmentId: string
  /** Under 18, so a parent has to agree. Only for new applications. */
  needsParent?: boolean
  /** Only for finished tests. */
  score?: number
}): Promise<void> {
  const applied = opts.event === 'applied'
  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 0;color:#6b7280;width:120px">${label}</td><td style="padding:6px 0;font-weight:600">${esc(value)}</td></tr>`
  const rows = [
    row('Name', opts.applicantName),
    row(opts.kind === 'university' ? 'University' : 'School', opts.school),
    row('Track', opts.track),
    ...(opts.score === undefined ? [] : [row('Score', `${opts.score} / 100`)]),
    ...(opts.needsParent ? [row('Parent', "Under 18: a parent's agreement is needed")] : []),
  ]
  const html = `<div style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:32px 24px;color:#111827">
        <h1 style="font-size:20px;font-weight:700;margin:0 0 16px">${applied ? 'New application' : 'Test finished'}</h1>
        <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:24px">${rows.join('')}</table>
        ${BTN(`${SITE}/admin/internship/${opts.assessmentId}`, 'View candidate →')}
        <p style="color:#9ca3af;font-size:11px;text-align:center;margin:0">Eduentry Admin</p>
      </div>`
  const subject = `${applied ? 'New applicant' : 'Test finished'}: ${opts.applicantName}`
  await Promise.all(opts.adminEmails.map((to) =>
    sendEmail(to, subject, html).catch((err) => console.error('[email] admin alert not sent', err instanceof Error ? err.message : err))))
}

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eduentry.com'

const BTN = (href: string, label: string) =>
  `<a href="${href}" style="display:block;background:#4f46e5;color:#fff;text-decoration:none;text-align:center;padding:14px;border-radius:10px;font-weight:600;font-size:15px;margin-bottom:28px">${label}</a>`

const FOOTER = `<p style="color:#9ca3af;font-size:11px;text-align:center;margin:0">Eduentry · If you no longer want reminders, simply complete or ignore this assessment.</p>`

// ── No-child onboarding reminder ─────────────────────────────────────────────

export async function sendNoChildReminderEmail(opts: {
  to: string
  name: string
}): Promise<void> {
  const addChildUrl  = `${SITE}/dashboard`
  const sampleUrl    = `${SITE}/sample-report`
  const n = opts.name

  await sendEmail(
    opts.to,
    'See what your child is really capable of',
    `<div style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:32px 24px;color:#111827">
      <h1 style="font-size:20px;font-weight:700;margin:0 0 12px">You're one step away</h1>
      <p style="color:#6b7280;font-size:14px;margin:0 0 20px">Hi ${n}, you created an Eduentry account yesterday but haven't added your child yet. The assessment takes under an hour and gives you a full cognitive profile — verbal reasoning, numeracy, and spatial thinking — benchmarked against children internationally.</p>
      <p style="color:#6b7280;font-size:14px;margin:0 0 20px">Here's an example of what the report looks like:</p>
      ${BTN(sampleUrl, 'View sample report →')}
      <p style="color:#6b7280;font-size:14px;margin:0 0 20px">Ready to get started? Add your child and begin the assessment from your dashboard:</p>
      ${BTN(addChildUrl, 'Add your child →')}
      <p style="color:#9ca3af;font-size:11px;text-align:center;margin:0">Eduentry · You're receiving this because you created an account. This is a one-time reminder.</p>
    </div>`
  )
}

// ── No-assessment reminder ───────────────────────────────────────────────────

export async function sendNoAssessmentReminderEmail(opts: {
  to: string
  parentName: string
  childName: string
}): Promise<void> {
  const dashboardUrl = `${SITE}/dashboard`
  const sampleUrl    = `${SITE}/sample-report`
  const p = opts.parentName
  const c = opts.childName

  await sendEmail(
    opts.to,
    `${c}'s assessment is ready to start`,
    `<div style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:32px 24px;color:#111827">
      <h1 style="font-size:20px;font-weight:700;margin:0 0 12px">Ready when ${c} is</h1>
      <p style="color:#6b7280;font-size:14px;margin:0 0 20px">Hi ${p}, you added ${c} to Eduentry yesterday but haven't started their assessment yet. It takes under an hour, adapts to their level automatically, and gives you a full cognitive profile — verbal reasoning, numeracy, and spatial thinking — benchmarked internationally.</p>
      <p style="color:#6b7280;font-size:14px;margin:0 0 20px">Here's what the report looks like when they're done:</p>
      ${BTN(sampleUrl, 'View sample report →')}
      <p style="color:#6b7280;font-size:14px;margin:0 0 20px">Start the assessment from your dashboard any time:</p>
      ${BTN(dashboardUrl, 'Start assessment →')}
      <p style="color:#9ca3af;font-size:11px;text-align:center;margin:0">Eduentry · This is a one-time reminder.</p>
    </div>`
  )
}

// ── Academic reminder emails ──────────────────────────────────────────────────

/** One layout for the emails about a test. All text is escaped here, including the names people type. */
function testEmail(locale: AssessmentLocale, blocks: string[], footer: string): string {
  const dir = locale === 'ar' ? 'rtl' : 'ltr'
  return `<div lang="${locale}" dir="${dir}" style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:32px 24px;color:#111827">
    ${blocks.join('\n    ')}
    <p style="color:#9ca3af;font-size:11px;text-align:center;margin:0">${esc(footer)}</p>
  </div>`
}
const H1 = (text: string) => `<h1 style="font-size:20px;font-weight:700;margin:0 0 12px">${esc(text)}</h1>`
const P = (text: string) => `<p style="color:#6b7280;font-size:14px;margin:0 0 20px">${esc(text)}</p>`
const LINK = (href: string, label: string) => BTN(esc(href), esc(label))
const SCORE = (score: number, label: string, caption: string) =>
  `<div style="background:#f5f3ff;border-radius:14px;padding:24px;text-align:center;margin-bottom:24px">
      <div style="font-size:52px;font-weight:800;color:#4f46e5;line-height:1">${score}</div>
      <div style="color:#7c3aed;font-weight:600;margin-top:6px">${esc(label)}</div>
      <div style="color:#9ca3af;font-size:12px;margin-top:4px">${esc(caption)}</div>
    </div>`

export async function sendAcademicReminderEmail(opts: {
  to: string
  parentName: string
  childName: string
  assessmentId: string
  reminderNumber: 1 | 2 | 3
  locale: AssessmentLocale
}): Promise<void> {
  const e = EMAIL_STRINGS[opts.locale]
  const r = e.reminders[opts.reminderNumber - 1]
  const v = { name: opts.childName, parent: opts.parentName }
  await sendEmail(opts.to, fmt(r.subject, v), testEmail(opts.locale, [
    H1(r.heading),
    P(`${fmt(e.hi, v)} ${fmt(r.intro, v)}`),
    LINK(`${SITE}/assessment/${opts.assessmentId}/question`, e.continueBtn),
    P(fmt(r.report, v)),
    LINK(`${SITE}${e.samplePath}`, e.sampleBtn),
    ...(r.note ? [P(r.note)] : []),
  ], e.footer))
}

// ── Internship reminder emails ────────────────────────────────────────────────

export async function sendInternshipReminderEmail(opts: {
  to: string
  name: string
  assessmentId: string
  reminderNumber: 1 | 2 | 3
}): Promise<void> {
  const continueUrl = `${SITE}/assessment/${opts.assessmentId}/question`
  const n = opts.name

  const variants: Record<1 | 2 | 3, { subject: string; html: string }> = {
    1: {
      subject: `You haven't finished your internship assessment`,
      html: `<div style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:32px 24px;color:#111827">
        <h1 style="font-size:20px;font-weight:700;margin:0 0 12px">Pick up where you left off</h1>
        <p style="color:#6b7280;font-size:14px;margin:0 0 20px">Hi ${n}, you started your Eduentry internship assessment yesterday but didn't quite finish. Your progress is saved — it should only take around 20 minutes to complete from where you left off.</p>
        ${BTN(continueUrl, 'Continue assessment →')}
        <p style="color:#6b7280;font-size:14px;margin:0 0 28px">Once you finish, you'll receive a full report showing your aptitude strengths, your track fit across Technology, Business, Data Analytics, and Digital Marketing — and the specific areas where you can improve before applying.</p>
        ${FOOTER}
      </div>`,
    },
    2: {
      subject: `Your internship assessment is still waiting`,
      html: `<div style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:32px 24px;color:#111827">
        <h1 style="font-size:20px;font-weight:700;margin:0 0 12px">Still time to finish</h1>
        <p style="color:#6b7280;font-size:14px;margin:0 0 20px">Hi ${n}, it's been a week since you started your assessment. Your progress is still saved — pick up right where you left off.</p>
        <p style="color:#6b7280;font-size:14px;margin:0 0 20px">Completing it gives you a detailed profile of your skills: where you're strongest, which internship track suits you best, and what to work on. Candidates who complete the assessment get matched to a track before the cohort closes.</p>
        ${BTN(continueUrl, 'Continue assessment →')}
        ${FOOTER}
      </div>`,
    },
    3: {
      subject: `Last reminder: your internship assessment expires soon`,
      html: `<div style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:32px 24px;color:#111827">
        <h1 style="font-size:20px;font-weight:700;margin:0 0 12px">Last reminder</h1>
        <p style="color:#6b7280;font-size:14px;margin:0 0 20px">Hi ${n}, this is our last reminder. Your in-progress assessment will be cleared after 30 days — after that you'd need to start from scratch.</p>
        <p style="color:#6b7280;font-size:14px;margin:0 0 20px">Finishing takes around 20 minutes and gives you a complete breakdown of your aptitude scores, track fit, and improvement areas — everything you need to understand where you stand as a candidate.</p>
        ${BTN(continueUrl, 'Complete your assessment →')}
        <p style="color:#6b7280;font-size:13px;margin:0 0 28px">After this we won't send any further reminders.</p>
        ${FOOTER}
      </div>`,
    },
  }

  const { subject, html } = variants[opts.reminderNumber]
  await sendEmail(opts.to, subject, html)
}

export async function sendGuestResumeReminderEmail(opts: {
  to: string
  guestName: string
  resumeUrl: string
  claimUrl: string
  locale: AssessmentLocale
}): Promise<void> {
  const e = EMAIL_STRINGS[opts.locale]
  const v = { name: opts.guestName }
  await sendEmail(opts.to, fmt(e.resume.subject, v), testEmail(opts.locale, [
    H1(e.resume.heading),
    P(fmt(e.resume.intro, v)),
    P(e.resume.continueText),
    LINK(opts.resumeUrl, e.continueBtn),
    P(e.resume.accountText),
    LINK(opts.claimUrl, e.accountBtn),
  ], e.resume.footer))
}

export async function sendInternshipConfirmationEmail(opts: {
  kind: 'school' | 'university'
  to: string
  name: string
  track: string
  locale: AssessmentLocale
}): Promise<void> {
  const strings = INTERNSHIP_STRINGS[opts.locale]
  const m = opts.kind === 'university' ? { ...strings.email, ...strings.fellowshipEmail } : strings.email
  await sendEmail(opts.to, m.subject, testEmail(opts.locale, [
    H1(m.heading),
    P(fmt(m.text, { name: opts.name, track: opts.track })),
    P(m.ready),
    LINK(`${SITE}/dashboard`, m.button),
  ], m.footer))
}

/** Asks the parent of an applicant under 18 to agree. */
export async function sendGuardianEmail(opts: {
  to: string
  guardianName: string
  studentName: string
  token: string
  locale: AssessmentLocale
}): Promise<void> {
  const m = GUARDIAN_MESSAGES[opts.locale]
  const v = { name: opts.studentName.slice(0, 80), guardian: opts.guardianName.slice(0, 80) }
  await sendEmail(opts.to, fmt(m.subject, v), testEmail(opts.locale, [
    H1(fmt(m.heading, v)),
    P(fmt(m.hello, v)),
    P(fmt(m.intro, v)),
    ...m.terms.map((t) => P(fmt(t, v))),
    LINK(`${SITE}/guardian/${opts.token}`, m.button),
    P(m.notYou),
  ], m.footer))
}

export async function sendParentLinkNotificationEmail(opts: {
  to: string
  studentName: string
}): Promise<void> {
  await sendEmail(
    opts.to,
    `${opts.studentName} has registered for the internship assessment`,
    `<div style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:32px 24px;color:#111827">
      <h1 style="font-size:20px;font-weight:700;margin:0 0 12px">Your child has registered</h1>
      <p style="color:#6b7280;font-size:14px;margin:0 0 24px">${esc(opts.studentName)} has created an account and started their internship assessment on Eduentry. You can view their progress and results in your dashboard.</p>
      <a href="${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eduentry.com'}/dashboard"
         style="display:block;background:#4f46e5;color:#fff;text-decoration:none;text-align:center;padding:14px;border-radius:10px;font-weight:600;font-size:14px">
        Go to dashboard →
      </a>
    </div>`
  )
}

interface ResultsEmailOptions {
  to: string
  childName: string
  overallScore: number
  scoreLabel: string
  resultsUrl: string
  locale: AssessmentLocale
}

export async function sendGuestResultsEmail(opts: {
  to: string
  guestName: string
  overallScore: number
  scoreLabel: string
  resultsUrl: string
  registerUrl: string
  locale: AssessmentLocale
}): Promise<void> {
  const e = EMAIL_STRINGS[opts.locale]
  const v = { name: opts.guestName }
  await sendEmail(opts.to, fmt(e.guestResults.subject, v), testEmail(opts.locale, [
    H1(fmt(e.guestResults.heading, v)),
    P(e.guestResults.intro),
    SCORE(opts.overallScore, opts.scoreLabel, e.scoreCaption),
    LINK(opts.resultsUrl, e.guestResults.view),
    LINK(opts.registerUrl, e.guestResults.save),
  ], e.guestResults.footer))
}

export async function sendResultsEmail(opts: ResultsEmailOptions): Promise<void> {
  const e = EMAIL_STRINGS[opts.locale]
  const v = { name: opts.childName }
  await sendEmail(opts.to, fmt(e.results.subject, v), testEmail(opts.locale, [
    H1(fmt(e.results.heading, v)),
    P(e.results.intro),
    SCORE(opts.overallScore, opts.scoreLabel, e.scoreCaption),
    LINK(opts.resultsUrl, e.results.view),
  ], e.results.footer))
}

// ── AI credit alert (admins) ─────────────────────────────────────────────────

/** Returns how many of the addresses were sent to. */
export async function sendAiCreditAlertEmail(opts: { to: string[]; problem: 'credit' | 'limit' }): Promise<number> {
  if (!process.env.RESEND_API_KEY) return 0
  const { subject, text, url, button } =
    opts.problem === 'credit'
      ? {
          subject: 'Eduentry: AI credit has run out',
          text: 'The Claude API refused a request because the account is out of credit or has a billing problem. Assessments cannot create new questions until this is fixed.',
          url: 'https://platform.claude.com/settings/billing',
          button: 'Open billing →',
        }
      : {
          subject: 'Eduentry: AI spending limit reached',
          text: 'The Claude API refused a request because the monthly spending limit has been reached. Assessments cannot create new questions until the limit is raised or the month restarts.',
          url: 'https://platform.claude.com/spending/spend-limits',
          button: 'Open spend limits →',
        }
  const html = `<div style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:32px 24px;color:#111827">
      <h1 style="font-size:20px;font-weight:700;margin:0 0 16px">${subject.replace('Eduentry: ', '')}</h1>
      <p style="color:#374151;font-size:14px;line-height:1.6;margin:0 0 24px">${text}</p>
      ${BTN(url, button)}
      <p style="color:#9ca3af;font-size:11px;text-align:center;margin:0">Eduentry Admin · Sent at most once every 24 hours</p>
    </div>`
  const results = await Promise.allSettled(opts.to.map((email) => sendEmail(email, subject, html)))
  for (const r of results) if (r.status === 'rejected') console.error('[ai-credit-alert]', String(r.reason))
  return results.filter((r) => r.status === 'fulfilled').length
}
