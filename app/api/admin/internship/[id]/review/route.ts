import { NextRequest, NextResponse } from 'next/server'
import { apiError, isUuid, withAdmin } from '@/lib/admin-api'
import { logAdminAction } from '@/lib/admin-auth'
import { findCandidate, isMissingTable } from '@/lib/admin-candidates'
import { NOTE_MAX, STAGES } from '@/lib/admin-review'

/** Saves the decision and the private note. Sends nothing to the student. */
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return withAdmin(async ({ admin, db }) => {
    const { stage, note } = await request.json()
    if (!STAGES.includes(stage)) return apiError('Invalid decision', 400)
    if (typeof note !== 'string' || note.length > NOTE_MAX) return apiError(`The note can have up to ${NOTE_MAX} characters.`, 400)
    const candidate = isUuid(id) ? await findCandidate(db, id) : null
    if (!candidate) return apiError('Candidate not found', 404)

    const { error } = await db.from('candidate_reviews').upsert({
      assessment_id: id, stage, note: note.trim() || null, updated_by: admin.email, updated_at: new Date().toISOString(),
    }, { onConflict: 'assessment_id' })
    if (isMissingTable(error)) return apiError('Not saved: run supabase/migration_candidate_reviews.sql in the Supabase SQL editor first.', 500)
    if (error) return apiError(error.message, 500)
    await logAdminAction(db, admin, 'review', 'candidate', id, { stage })
    return NextResponse.json({ ok: true })
  })
}
