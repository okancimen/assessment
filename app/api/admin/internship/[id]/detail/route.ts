import { NextRequest, NextResponse } from 'next/server'
import { apiError, isUuid, withAdmin } from '@/lib/admin-api'
import { findCandidate } from '@/lib/admin-candidates'

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params // assessment id
  return withAdmin(async ({ db }) => {
    if (!isUuid(id)) return apiError('Candidate not found', 404)
    const [candidate, result, cohorts] = await Promise.all([
      findCandidate(db, id),
      db.from('results').select('subject_scores, ai_summary').eq('assessment_id', id).maybeSingle(),
      db.from('cohorts').select('id, name').order('start_date', { ascending: false }),
    ])
    if (!candidate) return apiError('Candidate not found', 404)
    if (result.error) return apiError(result.error.message, 500)
    if (cohorts.error) return apiError(cohorts.error.message, 500)

    const { cvPath, ...rest } = candidate
    return NextResponse.json({
      ...rest,
      hasCv: !!cvPath,
      cohorts: cohorts.data ?? [],
      scores: result.data?.subject_scores ?? null,
      aiSummary: result.data?.ai_summary ?? null,
    })
  })
}
