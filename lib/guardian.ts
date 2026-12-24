const YEAR = 365.25 * 24 * 60 * 60 * 1000
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/

/** The privacy policy says nobody younger may use the internship test. */
export const MIN_AGE = 14

/** Whole years since the date of birth, or null if the date makes no sense. */
export function ageFromDob(dob: unknown, now = Date.now()): number | null {
  if (typeof dob !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dob)) return null
  const born = new Date(`${dob}T00:00:00Z`)
  if (Number.isNaN(born.getTime()) || born.toISOString().slice(0, 10) !== dob) return null
  const today = new Date(now)
  let age = today.getUTCFullYear() - born.getUTCFullYear()
  const birthdayPassed = today.getUTCMonth() > born.getUTCMonth()
    || (today.getUTCMonth() === born.getUTCMonth() && today.getUTCDate() >= born.getUTCDate())
  if (!birthdayPassed) age -= 1
  return age < 0 || (now - born.getTime()) / YEAR > 110 ? null : age
}

export interface GuardianInput { name: string; email: string; confirmed: boolean }
export type GuardianProblem = 'name' | 'email' | 'own' | 'confirm'

export function checkGuardian(g: GuardianInput, applicantEmail?: string | null): GuardianProblem | null {
  if (!g.name.trim() || g.name.trim().length > 120) return 'name'
  if (!EMAIL.test(g.email.trim()) || g.email.length > 254) return 'email'
  if (applicantEmail && g.email.trim().toLowerCase() === applicantEmail.trim().toLowerCase()) return 'own'
  if (!g.confirmed) return 'confirm'
  return null
}
