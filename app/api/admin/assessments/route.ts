import { NextResponse } from 'next/server'
import { apiError, isUuid, withAdmin } from '@/lib/admin-api'
import { logAdminAction } from '@/lib/admin-auth'

/** Deletes a guest assessment. Assessments that belong to an account cannot be deleted here. */
export async function DELETE(req: Request) {
  return withAdmin(async ({ admin, db }) => {
    const { assessmentId, type } = await req.json()
    if (!isUuid(assessmentId)) return apiError('Missing assessmentId', 400)

    // Personality assessments live in their own table; everything else is in assessments.
    const table = type === 'personality' ? 'personality_assessments' : 'assessments'

    // Sessions, answers and results go too (ON DELETE CASCADE).
    const { data, error } = await db.from(table).delete()
      .eq('id', assessmentId).is('child_id', null).select('id')
    if (error) return apiError(error.message, 500)
    if (!data?.length) return apiError('This assessment no longer exists, or it now belongs to an account.', 409)

    await logAdminAction(db, admin, 'delete', table, assessmentId)
    return NextResponse.json({ success: true })
  })
}
