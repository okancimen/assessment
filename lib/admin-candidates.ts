import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'
import { fetchAll, one } from '@/lib/admin-data'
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

export async function listCandidates(db: SupabaseClient) {
  const [school, university, details] = await Promise.all([
    fetchAll<ProfileRow>((a, b) => db.from('internship_profiles').select(SELECT).order('id').range(a, b)),
    fetchAll<ProfileRow>((a, b) => db.from('university_profiles').select(SELECT).order('id').range(a, b)),
    fetchAll<{ id: string; results: unknown; assessment_sessions: unknown }>((a, b) => db.from('assessments')
      .select('id, results(subject_scores), assessment_sessions(completed_subjects, question_index)')
      .in('assessment_type', ['internship', 'internship_university']).order('id').range(a, b)),
  ])
  const byId = new Map(details.map((d) => [d.id, d]))
  return [
    ...school.map((p) => normalise('school', p)),
    ...university.map((p) => normalise('university', p)),
  ].map((c) => {
    const d = byId.get(c.assessmentId)
    return {
      ...c,
      overall: one<{ subject_scores: Partial<InternshipScores> | null }>(d?.results)?.subject_scores?.overall ?? null,
      progress: progress(c.status, one<SessionRow>(d?.assessment_sessions)),
    }
  }).sort((a, b) => b.appliedAt.localeCompare(a.appliedAt))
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
