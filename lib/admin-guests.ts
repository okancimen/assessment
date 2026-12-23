import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'
import { fetchAll, inRange, one } from '@/lib/admin-data'
import { parseRange } from '@/lib/admin-format'
import { getQuestions, type Tier } from '@/lib/personality-questions'
import { QUESTIONS_PER_SUBJECT, SUBJECTS, SUBJECT_LABELS } from '@/types'
import type { GuestAssessment } from '@/components/admin/GuestAssessmentsTable'

const ACADEMIC_TOTAL = SUBJECTS.length * QUESTIONS_PER_SUBJECT

export interface GuestRow extends GuestAssessment {
  answered: number
  total: number
}

export interface GuestFilters {
  q?: string
  status?: string
  type?: string
  from?: string
  to?: string
}

type Raw = {
  id: string; guest_name: string | null; guest_age: number | null; guest_country: string | null; guest_city: string | null
  guest_email?: string | null; reminder_sent_at?: string | null; assessment_type?: string | null; age_tier?: number
  child_id: string | null; status: string; created_at: string; assessment_sessions?: unknown; personality_answers?: unknown
}

// One definition of "guest" everywhere: anything started without an account, whether or not it
// was later claimed. Claiming clears the token but keeps the name.
const IS_GUEST = 'guest_name.not.is.null,guest_token.not.is.null'
const COMMON = 'id, guest_name, guest_age, guest_country, guest_city, child_id, status, created_at'

/** Every guest assessment, newest first. */
export async function loadGuests(db: SupabaseClient): Promise<GuestRow[]> {
  const [academic, personality] = await Promise.all([
    fetchAll<Raw>((a, b) => db.from('assessments')
      .select(`${COMMON}, guest_email, reminder_sent_at, assessment_type, assessment_sessions(completed_subjects, question_index)`)
      .or(IS_GUEST).order('id').range(a, b)),
    fetchAll<Raw>((a, b) => db.from('personality_assessments')
      .select(`${COMMON}, age_tier, personality_answers(count)`)
      .or(IS_GUEST).order('id').range(a, b)),
  ])

  const toRow = (g: Raw, type: string, answeredSoFar: number, total: number): GuestRow => {
    const answered = g.status === 'completed' ? total : Math.min(answeredSoFar, total)
    return {
      id: g.id,
      guest_name: g.guest_name,
      guest_age: g.guest_age,
      guest_country: g.guest_country,
      guest_city: g.guest_city,
      guest_email: g.guest_email ?? null,
      reminder_sent_at: g.reminder_sent_at ?? null,
      assessment_type: type,
      status: g.status,
      claimed: g.child_id != null,
      progress: total ? Math.round((answered / total) * 100) : 0,
      created_at: g.created_at,
      answered,
      total,
    }
  }

  return [
    ...academic.map((g) => {
      const s = one<{ completed_subjects: string[] | null; question_index: number | null }>(g.assessment_sessions)
      const answered = (s?.completed_subjects?.length ?? 0) * QUESTIONS_PER_SUBJECT + (s?.question_index ?? 0)
      return toRow(g, g.assessment_type ?? 'academic', answered, ACADEMIC_TOTAL)
    }),
    ...personality.map((g) => toRow(
      g, 'personality', one<{ count: number }>(g.personality_answers)?.count ?? 0, getQuestions(g.age_tier as Tier).length,
    )),
  ].sort((a, b) => b.created_at.localeCompare(a.created_at))
}

/** Keeps guests who started in the chosen period. Without a period, keeps all. */
export function guestsInPeriod(rows: GuestRow[], { from, to }: GuestFilters) {
  if (!from && !to) return rows
  const { fromISO, toISO } = parseRange({ from, to })
  return rows.filter((r) => inRange(r.created_at, fromISO, toISO))
}

export function filterGuests(rows: GuestRow[], { q, status, type }: GuestFilters) {
  const needle = q?.trim().toLowerCase()
  return rows.filter((r) =>
    (!needle || [r.guest_name, r.guest_email, r.guest_city, r.guest_country].some((v) => v?.toLowerCase().includes(needle))) &&
    (!type || r.assessment_type === type) &&
    (!status || (status === 'claimed' ? r.claimed : r.status === status)))
}

/** How many guests got at least this far. */
export function dropOffSteps(rows: GuestRow[], kind: 'academic' | 'personality') {
  const group = rows.filter((r) => r.assessment_type === kind)
  const reached = (min: (r: GuestRow) => number) => group.filter((r) => r.answered >= min(r)).length

  const milestones: [string, (r: GuestRow) => number][] = kind === 'academic'
    ? [
        ['Answered question 1', () => 1],
        ['Answered 5 questions', () => 5],
        ...SUBJECTS.slice(0, -1).map((s, i): [string, () => number] =>
          [`Finished ${SUBJECT_LABELS[s]} (${(i + 1) * QUESTIONS_PER_SUBJECT})`, () => (i + 1) * QUESTIONS_PER_SUBJECT]),
        [`Answered all ${ACADEMIC_TOTAL}`, () => ACADEMIC_TOTAL],
      ]
    : [
        ['Answered question 1', () => 1],
        ['Reached 25%', (r) => Math.ceil(r.total * 0.25)],
        ['Reached 50%', (r) => Math.ceil(r.total * 0.5)],
        ['Reached 75%', (r) => Math.ceil(r.total * 0.75)],
        ['Answered all', (r) => r.total],
      ]

  return [
    { label: 'Started', count: group.length },
    ...milestones.map(([label, min]) => ({ label, count: reached(min) })),
    { label: 'Got results', count: group.filter((r) => r.status === 'completed').length },
  ]
}
