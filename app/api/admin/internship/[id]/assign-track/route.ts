import { NextRequest, NextResponse } from 'next/server'
import { apiError, withAdmin } from '@/lib/admin-api'
import { logAdminAction } from '@/lib/admin-auth'
import { INTERNSHIP_TRACKS } from '@/types'

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return withAdmin(async ({ admin, db }) => {
    const { track } = await request.json()
    if (track !== null && !INTERNSHIP_TRACKS.includes(track)) return apiError('Invalid track', 400)

    const { data, error } = await db.from('internship_profiles')
      .update({ admin_assigned_track: track }).eq('assessment_id', id).select('id')
    if (error) return apiError(error.message, 500)
    if (!data?.length) return apiError('Candidate not found', 404)
    await logAdminAction(db, admin, 'assign_track', 'candidate', id, { track })
    return NextResponse.json({ ok: true })
  })
}
