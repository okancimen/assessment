import { NextRequest, NextResponse } from 'next/server'
import { apiError, isUuid, withAdmin } from '@/lib/admin-api'
import { logAdminAction } from '@/lib/admin-auth'
import { parseCohort } from '@/lib/admin-cohorts'

type Ctx = { params: Promise<{ id: string }> }

export async function PATCH(request: NextRequest, { params }: Ctx) {
  const { id } = await params
  return withAdmin(async ({ admin, db }) => {
    if (!isUuid(id)) return apiError('Cohort not found', 404)
    const parsed = parseCohort(await request.json())
    if ('error' in parsed) return apiError(parsed.error, 400)

    const { data, error } = await db.from('cohorts').update(parsed.values).eq('id', id).select('id').maybeSingle()
    if (error) return apiError(error.message, 500)
    if (!data) return apiError('Cohort not found', 404)
    await logAdminAction(db, admin, 'update', 'cohort', id, parsed.values)
    return NextResponse.json({ ok: true })
  })
}

export async function DELETE(_request: NextRequest, { params }: Ctx) {
  const { id } = await params
  return withAdmin(async ({ admin, db }) => {
    if (!isUuid(id)) return apiError('Cohort not found', 404)

    // The database refuses to delete a cohort that candidates still point to.
    const { data, error } = await db.from('cohorts').delete().eq('id', id).select('id, name').maybeSingle()
    if (error?.code === '23503') return apiError('This cohort still has candidates. Move them to another cohort first.', 409)
    if (error) return apiError(error.message, 500)
    if (!data) return apiError('Cohort not found', 404)
    await logAdminAction(db, admin, 'delete', 'cohort', id, { name: data.name })
    return NextResponse.json({ ok: true })
  })
}
