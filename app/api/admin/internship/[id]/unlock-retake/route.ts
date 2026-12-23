import { NextRequest, NextResponse } from 'next/server'
import { apiError, isUuid, withAdmin } from '@/lib/admin-api'
import { logAdminAction } from '@/lib/admin-auth'
import { findCandidate } from '@/lib/admin-candidates'
import { getInternshipSubjects } from '@/types'

export async function POST(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return withAdmin(async ({ admin, db }) => {
    const candidate = isUuid(id) ? await findCandidate(db, id) : null
    if (!candidate) return apiError('Candidate not found', 404)
    if (!candidate.track) return apiError('This candidate has no track. Assign one first.', 400)

    // Each step can safely run twice, so if one fails the reset can simply be run again.
    const steps: [string, () => PromiseLike<{ error: { message: string } | null }>][] = [
      ['answers', () => db.from('assessment_questions').delete().eq('assessment_id', id)],
      ['results', () => db.from('results').delete().eq('assessment_id', id)],
      ['session', () => db.from('assessment_sessions').upsert({
        assessment_id: id,
        current_subject: getInternshipSubjects(candidate.track!)[0],
        subject_index: 0,
        question_index: 0,
        difficulty_level: 5,
        subject_scores: {},
        completed_subjects: [],
        prefetched_question: null,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'assessment_id' })],
      ['status', () => db.from('assessments').update({
        status: 'pending', started_at: null, completed_at: null, retake_unlocked: false,
        reminder_count: 0, reminder_sent_at: null,
      }).eq('id', id)],
    ]
    for (const [name, run] of steps) {
      const { error } = await run()
      if (error) return apiError(`The reset stopped at "${name}": ${error.message}. Run it again to finish.`, 500)
    }

    await logAdminAction(db, admin, 'unlock_retake', 'candidate', id)
    return NextResponse.json({ ok: true })
  })
}
