import { NextRequest, NextResponse } from 'next/server'
import { apiError, isUuid, withAdmin } from '@/lib/admin-api'
import { CV_BUCKET, findCandidate } from '@/lib/admin-candidates'

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params // assessment id
  return withAdmin(async ({ db }) => {
    const candidate = isUuid(id) ? await findCandidate(db, id) : null
    if (!candidate?.cvPath) return apiError('No CV on file', 404)

    // Link works for 5 minutes and downloads rather than opening.
    const { data, error } = await db.storage.from(CV_BUCKET[candidate.kind])
      .createSignedUrl(candidate.cvPath, 300, { download: true })
    if (error) return apiError(error.message, 500)
    return NextResponse.json({ url: data.signedUrl })
  })
}
