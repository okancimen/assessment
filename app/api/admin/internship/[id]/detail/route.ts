import { NextRequest, NextResponse } from 'next/server'
import { toAssessmentLocale } from '@/lib/assessment-i18n/locales'
import { toStage } from '@/lib/admin-review'
import { apiError, isUuid, withAdmin } from '@/lib/admin-api'
import { findCandidate, isMissingTable } from '@/lib/admin-candidates'

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params // assessment id
  return withAdmin(async ({ db }) => {
    if (!isUuid(id)) return apiError('Candidate not found', 404)
    const [candidate, result, cohorts, guardian, assessment, review] = await Promise.all([
      findCandidate(db, id),
      db.from('results').select('subject_scores, ai_summary').eq('assessment_id', id).maybeSingle(),
      db.from('cohorts').select('id, name').order('start_date', { ascending: false }),
      db.from('guardian_consents').select('guardian_name, guardian_email, confirmed_at').eq('assessment_id', id).maybeSingle(),
      db.from('assessments').select('*').eq('id', id).maybeSingle(),
      db.from('candidate_reviews').select('stage, note, updated_by, updated_at').eq('assessment_id', id).maybeSingle(),
    ])
    if (!candidate) return apiError('Candidate not found', 404)
    if (result.error) return apiError(result.error.message, 500)
    if (cohorts.error) return apiError(cohorts.error.message, 500)

    if (assessment.error) return apiError(assessment.error.message, 500)
    // Without the table the page still works. Any other problem must not look like an empty note.
    if (review.error && !isMissingTable(review.error)) return apiError(review.error.message, 500)

    // Not fatal: the rest of the page still works if migration_guardian_consent.sql has not been run
    if (guardian.error) console.error('[admin/detail] guardian_consents', guardian.error.message)

    const { cvPath, ...rest } = candidate
    return NextResponse.json({
      ...rest,
      hasCv: !!cvPath,
      cohorts: cohorts.data ?? [],
      guardian: guardian.data ? { name: guardian.data.guardian_name, email: guardian.data.guardian_email, confirmedAt: guardian.data.confirmed_at } : null,
      locale: toAssessmentLocale(assessment.data?.locale),
      completedAt: assessment.data?.completed_at ?? null,
      review: {
        stage: toStage(review.data?.stage), note: review.data?.note ?? '',
        updatedBy: review.data?.updated_by ?? null, updatedAt: review.data?.updated_at ?? null,
      },
      scores: result.data?.subject_scores ?? null,
      aiSummary: result.data?.ai_summary ?? null,
    })
  })
}
