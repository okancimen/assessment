import { NextRequest } from 'next/server'
import { withAdmin } from '@/lib/admin-api'
import { logAdminAction } from '@/lib/admin-auth'
import { csvResponse } from '@/lib/admin-csv'
import { filterGuests, guestsInPeriod, loadGuests } from '@/lib/admin-guests'

const COLUMNS = ['Name', 'Age', 'City', 'Country', 'Email', 'Assessment', 'Status', 'Answered', 'Questions', 'Claimed', 'Started (UTC)']

export async function GET(request: NextRequest) {
  return withAdmin(async ({ admin, db }) => {
    const filters = Object.fromEntries(request.nextUrl.searchParams)
    const rows = filterGuests(guestsInPeriod(await loadGuests(db), filters), filters)

    await logAdminAction(db, admin, 'export', 'guests', 'csv', { rows: rows.length })
    return csvResponse('guests', [
      COLUMNS,
      ...rows.map((r) => [
        r.guest_name, r.guest_age, r.guest_city, r.guest_country, r.guest_email, r.assessment_type, r.status,
        r.answered, r.total, r.claimed ? 'yes' : 'no', r.created_at.slice(0, 16).replace('T', ' '),
      ]),
    ])
  })
}
