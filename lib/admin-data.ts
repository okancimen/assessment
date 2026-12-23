import 'server-only'
import type { SupabaseClient, User } from '@supabase/supabase-js'
import type { DailyPoint } from '@/components/admin/GrowthLineChart'
import type { AdminUser } from '@/components/admin/UsersTable'
import { formatDate } from '@/lib/admin-format'

const PAGE = 1000

type PageResult = { data: unknown; error: { message: string } | null }

/**
 * Reads every row, not just the first 1,000 that Supabase returns per request.
 * Throws on failure, so a broken query shows the error page instead of a zero.
 * The query must have a stable order.
 */
export async function fetchAll<T>(query: (from: number, to: number) => PromiseLike<PageResult>): Promise<T[]> {
  const rows: T[] = []
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await query(from, from + PAGE - 1)
    if (error) throw new Error(`Database error: ${error.message}`)
    const batch = (data ?? []) as T[]
    rows.push(...batch)
    if (batch.length < PAGE) return rows
  }
}

export async function listAllUsers(db: SupabaseClient): Promise<User[]> {
  const users: User[] = []
  for (let page = 1; ; page++) {
    const { data, error } = await db.auth.admin.listUsers({ page, perPage: PAGE })
    if (error) throw new Error(`Could not list users: ${error.message}`)
    users.push(...data.users)
    if (data.users.length < PAGE) return users
  }
}

/** Supabase embeds a one-to-one relation as an object and a one-to-many as a list. */
export function one<T>(embed: unknown): T | null {
  return ((Array.isArray(embed) ? embed[0] : embed) ?? null) as T | null
}

// ── Everything the overview and active-users pages need ─────────────────────

type ChildRef = { parent_id: string | null; student_user_id: string | null }

/** One academic, internship, university or personality assessment. */
export interface ActivityRow {
  id: string
  type: string
  status: string
  created_at: string
  completed_at: string | null
  guest_name: string | null
  /** Account holders this assessment belongs to; empty for guests. */
  userIds: string[]
}

export interface ChildRow extends ChildRef { id: string }

export async function loadActivity(db: SupabaseClient) {
  type Raw = Omit<ActivityRow, 'type' | 'userIds'> & { assessment_type?: string | null; parent_id?: string | null; children: unknown }

  const [users, children, profiles, assessments, personality] = await Promise.all([
    listAllUsers(db),
    fetchAll<ChildRow>((a, b) => db.from('children').select('id, parent_id, student_user_id').order('id').range(a, b)),
    fetchAll<{ id: string; country: string | null; city: string | null }>((a, b) =>
      db.from('profiles').select('id, country, city').order('id').range(a, b)),
    fetchAll<Raw>((a, b) => db.from('assessments')
      .select('id, assessment_type, status, created_at, completed_at, guest_name, children(parent_id, student_user_id)')
      .order('id').range(a, b)),
    fetchAll<Raw>((a, b) => db.from('personality_assessments')
      .select('id, parent_id, status, created_at, completed_at, guest_name, children(parent_id, student_user_id)')
      .order('id').range(a, b)),
  ])

  const toActivity = (r: Raw, type: string): ActivityRow => {
    const child = one<ChildRef>(r.children)
    return {
      id: r.id,
      type,
      status: r.status,
      created_at: r.created_at,
      // Older rows can be completed without a completion time.
      completed_at: r.status === 'completed' ? r.completed_at ?? r.created_at : null,
      guest_name: r.guest_name,
      userIds: [...new Set([child?.parent_id, child?.student_user_id, r.parent_id].filter(Boolean) as string[])],
    }
  }

  return {
    users,
    children,
    profiles,
    activity: [
      ...assessments.map((r) => toActivity(r, r.assessment_type || 'academic')),
      ...personality.map((r) => toActivity(r, 'personality')),
    ],
  }
}

export type Activity = Awaited<ReturnType<typeof loadActivity>>

export function inRange(iso: string | null, fromISO: string, toISO: string) {
  if (!iso) return false
  const t = Date.parse(iso)
  return t >= Date.parse(fromISO) && t <= Date.parse(toISO)
}

/** Turns auth users into table rows. */
export function buildUserRows({ children, profiles, activity }: Activity, users: User[]): AdminUser[] {
  const childCount = new Map<string, number>()
  const students = new Set<string>()
  for (const c of children) {
    if (c.parent_id) childCount.set(c.parent_id, (childCount.get(c.parent_id) ?? 0) + 1)
    if (c.student_user_id) students.add(c.student_user_id)
  }

  const completed = new Map<string, number>()
  const types = new Map<string, Set<string>>()
  for (const a of activity) {
    for (const uid of a.userIds) {
      if (!types.has(uid)) types.set(uid, new Set())
      types.get(uid)!.add(a.type)
      if (a.status === 'completed') completed.set(uid, (completed.get(uid) ?? 0) + 1)
    }
  }

  const locations = new Map(profiles.map((p) => [p.id, { country: p.country, city: p.city }]))

  return users.map((u) => {
    const isParent = childCount.has(u.id)
    const isStudent = students.has(u.id)
    return {
      id: u.id,
      email: u.email ?? '',
      full_name: (u.user_metadata?.full_name as string | undefined) ?? null,
      created_at: u.created_at,
      children: childCount.get(u.id) ?? 0,
      completed: completed.get(u.id) ?? 0,
      assessmentTypes: [...(types.get(u.id) ?? [])],
      location: locations.get(u.id) ?? null,
      role: isParent && isStudent ? 'both' : isParent ? 'parent' : isStudent ? 'student' : 'none',
    }
  })
}

export function buildDaily(
  from: string,
  to: string,
  series: { users?: string[]; started: string[]; completed: string[] },
): DailyPoint[] {
  const count = (dates: string[] = []) => {
    const m = new Map<string, number>()
    for (const d of dates) m.set(d.slice(0, 10), (m.get(d.slice(0, 10)) ?? 0) + 1)
    return m
  }
  const users = count(series.users), started = count(series.started), completed = count(series.completed)

  const points: DailyPoint[] = []
  const end = new Date(to + 'T00:00:00Z')
  for (const d = new Date(from + 'T00:00:00Z'); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    const date = d.toISOString().slice(0, 10)
    points.push({
      date,
      label: formatDate(date, { day: 'numeric', month: 'short' }),
      users: users.get(date) ?? 0,
      started: started.get(date) ?? 0,
      completed: completed.get(date) ?? 0,
    })
  }
  return points
}
