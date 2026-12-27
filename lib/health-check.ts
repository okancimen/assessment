import Anthropic from '@anthropic-ai/sdk'
import { getAdminEmails } from '@/lib/admin'
import { creditProblem } from '@/lib/claude/credit-alert'
import { generateQuestion } from '@/lib/claude/questions'
import { sendHealthAlertEmail } from '@/lib/email'
import { createAdminClient } from '@/lib/supabase/admin'

const MINUTE = 60 * 1000
const AI_TIMEOUT = 3 * MINUTE
/** A little over a day, so nothing falls between two daily runs. */
const LOOK_BACK = 25 * 60 * MINUTE
/** A guest's first question loads as soon as the test page opens, so ten minutes is plenty. */
const GRACE = 10 * MINUTE

interface Problem {
  kind: string
  error: string
  /** The credit alert has its own email. */
  alreadyEmailed?: boolean
}
export interface HealthResult { checks: number; problems: Problem[]; emailed: number }

const text = (err: unknown) => (err instanceof Error ? err.message : String(err)).slice(0, 300)

/** Writes one real question, the way a test does. It is not saved. */
async function checkAi(): Promise<Problem | null> {
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    await Promise.race([
      generateQuestion('mathematics', 10, 5),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('No question after 3 minutes')), AI_TIMEOUT) }),
    ])
    return null
  } catch (err) {
    const credit = err instanceof Anthropic.APIError && creditProblem(err.status ?? 0, JSON.stringify(err.error ?? {}))
    return { kind: 'AI questions', error: text(err), alreadyEmailed: Boolean(credit) }
  } finally {
    clearTimeout(timer)
  }
}

/**
 * Guest academic tests that were created but never got a question. Tests of signed-in families and
 * applicants are left out: those wait on a start page until someone clicks.
 */
async function checkFirstQuestions(db: ReturnType<typeof createAdminClient>, now: number): Promise<Problem | null> {
  const guestTests = () => db.from('assessments').select('id', { count: 'exact', head: true })
    .is('child_id', null).eq('assessment_type', 'academic')
    .gte('created_at', new Date(now - LOOK_BACK).toISOString())
    .lte('created_at', new Date(now - GRACE).toISOString())
  const kind = 'First question'
  try {
    const [all, stuck] = await Promise.all([guestTests(), guestTests().eq('status', 'pending')])
    const error = all.error ?? stuck.error
    if (error || all.count === null || stuck.count === null) {
      return { kind, error: `Could not read the tests: ${error?.message || 'no answer'}` }
    }
    if (!stuck.count) return null
    return { kind, error: `${stuck.count} of ${all.count} guest tests started in the last day never got a first question` }
  } catch (err) {
    return { kind, error: `Could not read the tests: ${text(err)}` }
  }
}

/** Checks that tests work and emails the admins if they do not. Never throws. */
export async function runHealthCheck(): Promise<HealthResult> {
  const start = Date.now()
  const db = createAdminClient()
  const results = await Promise.all([checkAi(), checkFirstQuestions(db, start)])
  const problems = results.filter((p) => p !== null)

  let emailed = 0
  const toEmail = problems.filter((p) => !p.alreadyEmailed)
  if (toEmail.length) {
    emailed = await sendHealthAlertEmail({ to: getAdminEmails(), problems: toEmail })
    if (!emailed) problems.push({ kind: 'Alert email', error: 'Not sent: check ADMIN_EMAIL and RESEND_API_KEY' })
  }
  for (const p of problems) console.error(`[health-check] ${p.kind}: ${p.error}`)

  // Shown to admins under History.
  const { error } = await db.from('cron_logs').insert({
    job: 'health-check',
    submitted: results.filter((p) => p === null).length,
    total: results.length,
    failed: problems.length,
    errors: problems.length ? problems.map(({ kind, error }) => ({ kind, error })) : null,
    duration_ms: Date.now() - start,
  })
  if (error) console.error('[health-check] could not write the log', error.message)

  return { checks: results.length, problems, emailed }
}
