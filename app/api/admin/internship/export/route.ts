import { NextRequest } from 'next/server'
import { withAdmin } from '@/lib/admin-api'
import { logAdminAction } from '@/lib/admin-auth'
import { filterCandidates, listCandidates } from '@/lib/admin-candidates'
import { csvResponse } from '@/lib/admin-csv'
import { PARENT_LABELS, STAGE_LABELS } from '@/lib/admin-review'
import { INTERNSHIP_TRACK_LABELS } from '@/types'

const COLUMNS = ['Name', 'Email', 'Age', 'School or university', 'Year', 'Kind', 'Track', 'Cohort', 'Decision', 'Parent agreement', 'Status', 'Progress %', 'Score', 'Applied (UTC)', 'Test record']

/** The candidates list as a spreadsheet, with the same filters as the page. Private notes stay out. */
export async function GET(request: NextRequest) {
  return withAdmin(async ({ admin, db }) => {
    const rows = filterCandidates(await listCandidates(db), Object.fromEntries(request.nextUrl.searchParams))
    await logAdminAction(db, admin, 'export', 'candidates', 'csv', { rows: rows.length })
    return csvResponse('candidates', [
      COLUMNS,
      ...rows.map((c) => [
        c.name, c.email, c.age, c.school, c.yearGroup, c.kind, c.track ? INTERNSHIP_TRACK_LABELS[c.track] ?? c.track : null, c.cohortName,
        STAGE_LABELS[c.stage], PARENT_LABELS[c.parent], c.status, c.progress, c.overall, c.appliedAt.slice(0, 16).replace('T', ' '), c.isTest ? 'yes' : 'no',
      ]),
    ])
  })
}
