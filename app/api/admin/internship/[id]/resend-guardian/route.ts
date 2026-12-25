import { NextRequest, NextResponse } from 'next/server'
import { apiError, isUuid, withAdmin } from '@/lib/admin-api'
import { logAdminAction } from '@/lib/admin-auth'
import { findCandidate } from '@/lib/admin-candidates'
import { sendGuardianEmail } from '@/lib/email'
import { toAssessmentLocale } from '@/lib/assessment-i18n/locales'

/** Sends the parent the agreement email again, with the same link as before. */
export async function POST(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return withAdmin(async ({ admin, db }) => {
    const candidate = isUuid(id) ? await findCandidate(db, id) : null
    if (!candidate) return apiError('Candidate not found', 404)

    const [guardian, assessment] = await Promise.all([
      db.from('guardian_consents').select('guardian_name, guardian_email, token, confirmed_at').eq('assessment_id', id).maybeSingle(),
      db.from('assessments').select('*').eq('id', id).maybeSingle(),
    ])
    if (guardian.error) return apiError(guardian.error.message, 500)
    if (assessment.error) return apiError(assessment.error.message, 500)
    if (!guardian.data) return apiError('There is no parent on record for this candidate.', 404)
    if (guardian.data.confirmed_at) return apiError('This parent has already agreed.', 409)
    // Without a key the email helper does nothing, which must not look like success here.
    if (!process.env.RESEND_API_KEY) return apiError('Not sent: email is not set up on this server.', 500)

    await sendGuardianEmail({
      to: guardian.data.guardian_email,
      guardianName: guardian.data.guardian_name,
      studentName: candidate.name,
      token: guardian.data.token,
      locale: toAssessmentLocale(assessment.data?.locale),
    })
    await logAdminAction(db, admin, 'resend_parent_email', 'candidate', id)
    return NextResponse.json({ ok: true })
  })
}
