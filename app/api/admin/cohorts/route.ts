import { NextRequest, NextResponse } from 'next/server'
import { upcomingCohorts } from '@/app/ai/_lib/cohorts'
import { apiError, withAdmin } from '@/lib/admin-api'
import { logAdminAction } from '@/lib/admin-auth'
import { parseCohort } from '@/lib/admin-cohorts'

export async function GET() {
  return withAdmin(async ({ db }) => {
    const { data, error } = await db
      .from('cohorts')
      .select('id, name, start_date, description, internship_profiles(count), university_profiles(count)')
      .order('start_date', { ascending: false })
    if (error) return apiError(error.message, 500)

    const count = (v: unknown) => (v as { count: number }[] | null)?.[0]?.count ?? 0
    const dates = new Set((data ?? []).map((c) => c.start_date))
    return NextResponse.json({
      // Groups the fellowship page offers that are not in this list yet.
      missing: upcomingCohorts(4).filter((c) => !dates.has(c.start_date)),
      cohorts: (data ?? []).map(({ internship_profiles, university_profiles, ...c }) => ({
        ...c, candidate_count: count(internship_profiles) + count(university_profiles),
      })),
    })
  })
}

export async function POST(request: NextRequest) {
  return withAdmin(async ({ admin, db }) => {
    const parsed = parseCohort(await request.json())
    if ('error' in parsed) return apiError(parsed.error, 400)

    const { data, error } = await db.from('cohorts').insert({ ...parsed.values, created_by: admin.id }).select().single()
    if (error) return apiError(error.message, 500)
    await logAdminAction(db, admin, 'create', 'cohort', data.id, parsed.values)
    return NextResponse.json({ cohort: data })
  })
}
