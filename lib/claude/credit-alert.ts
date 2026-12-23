import { getAdminEmails } from '@/lib/admin'
import { sendAiCreditAlertEmail } from '@/lib/email'
import { createAdminClient } from '@/lib/supabase/admin'

export type CreditProblem = 'credit' | 'limit'

const JOB = 'ai_credit_alert'
const DAY = 24 * 60 * 60 * 1000
const RETRY = 10 * 60 * 1000

/** Tells "out of credit" and "spending limit reached" apart from every other API error. */
export function creditProblem(status: number, body: string): CreditProblem | null {
  let error: { type?: string; message?: string; details?: { error_code?: string } | null } = {}
  try {
    error = JSON.parse(body).error ?? {}
  } catch {}
  const message = (error.message ?? '').toLowerCase()
  if (status === 402 || error.type === 'billing_error' || message.includes('credit balance')) return 'credit'
  if (error.details?.error_code === 'enforced_spend_limit_reached' || message.includes('usage limits')) return 'limit'
  return null
}

// Checked and set without awaiting, so simultaneous failures send one email.
let quietUntil = 0

/** Emails the admins, at most once in 24 hours. Never throws. */
export async function alertAiCredit(problem: CreditProblem): Promise<void> {
  const now = Date.now()
  if (now < quietUntil) return
  quietUntil = now + RETRY

  try {
    // cron_logs remembers the last alert across server restarts.
    const db = createAdminClient()
    const { data, error } = await db
      .from('cron_logs')
      .select('created_at')
      .eq('job', JOB)
      .gte('created_at', new Date(now - DAY).toISOString())
      .order('created_at', { ascending: false })
      .limit(1)
    if (error) console.error('[ai-credit-alert] could not read the log', error.message)
    if (data?.length) {
      quietUntil = new Date(data[0].created_at).getTime() + DAY
      return
    }

    const to = getAdminEmails()
    const sent = await sendAiCreditAlertEmail({ to, problem })
    if (sent === 0) {
      console.error('[ai-credit-alert] no email sent: check ADMIN_EMAIL and RESEND_API_KEY')
      return
    }
    quietUntil = now + DAY

    const { error: logError } = await db
      .from('cron_logs')
      .insert({ job: JOB, submitted: sent, total: to.length, failed: to.length - sent, errors: { problem } })
    if (logError) console.error('[ai-credit-alert] could not write the log', logError.message)
  } catch (err) {
    console.error('[ai-credit-alert]', err instanceof Error ? err.message : String(err))
  }
}
