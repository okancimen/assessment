import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'
import { sendGuardianEmail } from '@/lib/email'
import { ageFromDob, checkGuardian, MIN_AGE, type GuardianInput } from '@/lib/guardian'
import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'

/**
 * Checks the parent details of an application. Returns the details to save (null for
 * applicants aged 18 or over), or an error for the reader.
 */
export function readGuardian(
  body: { guardian_name?: unknown; guardian_email?: unknown; guardian_confirmed?: unknown },
  dob: unknown,
  applicantEmail: string | null | undefined,
): { error: string } | { guardian: GuardianInput | null } {
  const age = ageFromDob(dob)
  if (age === null) return { error: 'Invalid date of birth' }
  if (age < MIN_AGE) return { error: 'Applicants must be at least 14' }
  if (age >= 18) return { guardian: null }
  const guardian: GuardianInput = {
    name: typeof body.guardian_name === 'string' ? body.guardian_name.trim() : '',
    email: typeof body.guardian_email === 'string' ? body.guardian_email.trim() : '',
    confirmed: body.guardian_confirmed === true,
  }
  if (checkGuardian(guardian, applicantEmail)) return { error: 'Parent or guardian details are required for under-18s' }
  return { guardian }
}

/** Saves the parent's details and emails them the link. Never blocks the application itself. */
export async function saveGuardian(db: SupabaseClient, opts: {
  assessmentId: string; studentName: string; guardian: GuardianInput; locale: AssessmentLocale
}): Promise<void> {
  const { data, error } = await db.from('guardian_consents').insert({
    assessment_id: opts.assessmentId,
    guardian_name: opts.guardian.name,
    guardian_email: opts.guardian.email,
  }).select('token').single()
  if (error || !data) {
    // Shown to admins as "No record" on the candidate's page.
    console.error('[guardian] not saved: has supabase/migration_guardian_consent.sql been run?', error?.message)
    return
  }
  sendGuardianEmail({
    to: opts.guardian.email, guardianName: opts.guardian.name, studentName: opts.studentName, token: data.token, locale: opts.locale,
  }).catch((err) => console.error('[guardian] email not sent', err instanceof Error ? err.message : err))
}
