import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'
import { fetchAll, one } from '@/lib/admin-data'
import { parentStatus, toStage, type ParentStatus, type Stage } from '@/lib/admin-review'
import { ageFromDob } from '@/lib/guardian'
import { INTERNSHIP_QUESTIONS_PER_SUBJECT, INTERNSHIP_TOTAL_QUESTIONS, type InternshipScores, type InternshipSubject, type InternshipTrack } from '@/types'

export type CandidateKind = 'school' | 'university'

export const CANDIDATE_TABLE: Record<CandidateKind, 'internship_profiles' | 'university_profiles'> = {
  school: 'internship_profiles',
  university: 'university_profiles',
}
export const CV_BUCKET: Record<CandidateKind, string> = {
  school: 'internship-cvs',
  university: 'fellowship-cvs',
}

interface ProfileRow {
  id: string
  assessment_id: string
  created_at: string
  year_group: string
  personal_statement: string | null
  cv_url: string | null
  cohort_id: string | null
  is_test?: boolean | null
  // school
  school_name?: string
  track_preferences?: string[] | null
  admin_assigned_track?: string | null
  // university
  university_name?: string
  track_preference?: string
  assessments: unknown
  children: unknown
  cohorts: unknown
}

function normalise(kind: CandidateKind, p: ProfileRow) {
  const assessment = one<{ status: string; created_at: string }>(p.assessments)
  const child = one<{ name: string; student_email: string | null; date_of_birth: string | null }>(p.children)
  const preferences = (kind === 'school' ? p.track_preferences ?? [] : [p.track_preference]).filter(Boolean) as InternshipTrack[]
  const assignedTrack = (p.admin_assigned_track ?? null) as InternshipTrack | null
  return {
    kind,
    assessmentId: p.assessment_id,
    name: child?.name ?? '—',
    email: child?.student_email ?? null,
    age: ageFromDob(child?.date_of_birth),
    school: (kind === 'school' ? p.school_name : p.university_name) ?? '—',
    yearGroup: p.year_group,
    statement: p.personal_statement,
    cvPath: p.cv_url ?? null,
    preferences,
    assignedTrack,
    track: assignedTrack ?? preferences[0] ?? null,
    cohortId: p.cohort_id,
    cohortName: one<{ name: string }>(p.cohorts)?.name ?? null,
    isTest: p.is_test === true,
    status: assessment?.status ?? 'pending',
    appliedAt: assessment?.created_at ?? p.created_at,
  }
}

export type Candidate = ReturnType<typeof normalise>

const SELECT = '*, assessments(status, created_at), children(name, student_email, date_of_birth), cohorts(name)'

type SessionRow = { completed_subjects: string[] | null; question_index: number | null }

function progress(status: string, session: SessionRow | null) {
  if (status === 'completed') return 100
  if (!session || status === 'pending') return 0
  const done = (session.completed_subjects ?? [])
    .reduce((sum, s) => sum + (INTERNSHIP_QUESTIONS_PER_SUBJECT[s as InternshipSubject] ?? 0), 0)
  return Math.min(100, Math.round(((done + (session.question_index ?? 0)) / INTERNSHIP_TOTAL_QUESTIONS) * 100))
}

/** True when a newer table has not been created in this database yet. */
export function isMissingTable(error: { code?: string } | null | undefined) {
  return error?.code === 'PGRST205' || error?.code === '42P01'
}

/** Rows of a side table by assessment id. The list still works if the table is missing. */
async function byAssessment<T extends { assessment_id: string }>(db: SupabaseClient, table: string, columns: string) {
  const rows: T[] = []
  for (let from = 0; ; from += 1000) {
    const { data, error } = await db.from(table).select(columns).order('assessment_id').range(from, from + 999)
    if (isMissingTable(error)) {
      console.error(`[admin] ${table} is missing: run its migration in supabase/`)
      break
    }
    if (error) throw new Error(`Database error: ${error.message}`)
    rows.push(...((data ?? []) as unknown as T[]))
    if ((data ?? []).length < 1000) break
  }
  return new Map(rows.map((r) => [r.assessment_id, r]))
}

export type ListedCandidate = Candidate & { overall: number | null; progress: number; stage: Stage; hasNote: boolean; parent: ParentStatus }

export async function listCandidates(db: SupabaseClient): Promise<ListedCandidate[]> {
  const [school, university, details, reviews, guardians] = await Promise.all([
    fetchAll<ProfileRow>((a, b) => db.from('internship_profiles').select(SELECT).order('id').range(a, b)),
    fetchAll<ProfileRow>((a, b) => db.from('university_profiles').select(SELECT).order('id').range(a, b)),
    fetchAll<{ id: string; results: unknown; assessment_sessions: unknown }>((a, b) => db.from('assessments')
      .select('id, results(subject_scores), assessment_sessions(completed_subjects, question_index)')
      .in('assessment_type', ['internship', 'internship_university']).order('id').range(a, b)),
    byAssessment<{ assessment_id: string; stage: string; note: string | null }>(db, 'candidate_reviews', 'assessment_id, stage, note'),
    byAssessment<{ assessment_id: string; confirmed_at: string | null }>(db, 'guardian_consents', 'assessment_id, confirmed_at'),
  ])
  const byId = new Map(details.map((d) => [d.id, d]))
  return [
    ...school.map((p) => normalise('school', p)),
    ...university.map((p) => normalise('university', p)),
  ].map((c) => {
    const d = byId.get(c.assessmentId)
    const review = reviews.get(c.assessmentId)
    return {
      ...c,
      overall: one<{ subject_scores: Partial<InternshipScores> | null }>(d?.results)?.subject_scores?.overall ?? null,
      progress: progress(c.status, one<SessionRow>(d?.assessment_sessions)),
      stage: toStage(review?.stage),
      hasNote: !!review?.note,
      parent: parentStatus(c.age, guardians.get(c.assessmentId)),
    }
  }).sort((a, b) => b.appliedAt.localeCompare(a.appliedAt))
}

export interface CandidateFilters {
  q?: string; kind?: string; status?: string; stage?: string; parent?: string; track?: string; cohort_id?: string; test?: string; sort?: string
}

export function filterCandidates(all: ListedCandidate[], f: CandidateFilters) {
  const needle = f.q?.trim().toLowerCase()
  const rows = all.filter((c) =>
    (f.test === '1' || !c.isTest) &&
    (!needle || [c.name, c.email, c.school].some((v) => v?.toLowerCase().includes(needle))) &&
    (!f.kind || c.kind === f.kind) &&
    (!f.status || c.status === f.status) &&
    (!f.stage || c.stage === f.stage) &&
    (!f.parent || (f.parent === 'needed' ? c.parent === 'waiting' || c.parent === 'missing' : c.parent === f.parent)) &&
    (!f.track || c.track === f.track) &&
    (!f.cohort_id || (f.cohort_id === 'none' ? !c.cohortId : c.cohortId === f.cohort_id)))
  return f.sort === 'score' ? rows.sort((a, b) => (b.overall ?? -1) - (a.overall ?? -1)) : rows
}

/** Finds a school or university candidate by assessment id. */
export async function findCandidate(db: SupabaseClient, assessmentId: string): Promise<Candidate | null> {
  for (const kind of ['school', 'university'] as const) {
    const { data, error } = await db.from(CANDIDATE_TABLE[kind]).select(SELECT).eq('assessment_id', assessmentId).maybeSingle()
    if (error) throw new Error(error.message)
    if (data) return normalise(kind, data as unknown as ProfileRow)
  }
  return null
}
