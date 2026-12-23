import { NextRequest, NextResponse } from 'next/server'
import { apiError, isUuid, withAdmin } from '@/lib/admin-api'
import { logAdminAction } from '@/lib/admin-auth'
import { CANDIDATE_TABLE, findCandidate } from '@/lib/admin-candidates'

/** Marks a candidate as a test record, which hides it from the list and the figures. */
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return withAdmin(async ({ admin, db }) => {
    const { is_test } = await request.json()
    if (typeof is_test !== 'boolean') return apiError('Invalid value', 400)
    const candidate = isUuid(id) ? await findCandidate(db, id) : null
    if (!candidate) return apiError('Candidate not found', 404)

    const { error } = await db.from(CANDIDATE_TABLE[candidate.kind]).update({ is_test }).eq('assessment_id', id)
    if (error) return apiError(error.message, 500)
    await logAdminAction(db, admin, is_test ? 'mark_test' : 'unmark_test', 'candidate', id)
    return NextResponse.json({ ok: true })
  })
}
