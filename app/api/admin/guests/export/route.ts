import { NextRequest } from 'next/server'
import { withAdmin } from '@/lib/admin-api'
import { logAdminAction } from '@/lib/admin-auth'
import { filterGuests, guestsInPeriod, loadGuests } from '@/lib/admin-guests'

const COLUMNS = ['Name', 'Age', 'City', 'Country', 'Email', 'Assessment', 'Status', 'Answered', 'Questions', 'Claimed', 'Started (UTC)']

function cell(value: string | number | null) {
  let s = value == null ? '' : String(value)
  // Guests type their own names: stop a spreadsheet from running one as a formula.
  if (typeof value === 'string' && /^[=+\-@\t\r]/.test(s)) s = `'${s}`
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

export async function GET(request: NextRequest) {
  return withAdmin(async ({ admin, db }) => {
    const filters = Object.fromEntries(request.nextUrl.searchParams)
    const rows = filterGuests(guestsInPeriod(await loadGuests(db), filters), filters)

    const csv = [
      COLUMNS,
      ...rows.map((r) => [
        r.guest_name, r.guest_age, r.guest_city, r.guest_country, r.guest_email, r.assessment_type, r.status,
        r.answered, r.total, r.claimed ? 'yes' : 'no', r.created_at.slice(0, 16).replace('T', ' '),
      ]),
    ].map((row) => row.map(cell).join(',')).join('\r\n')

    await logAdminAction(db, admin, 'export', 'guests', 'csv', { rows: rows.length })
    return new Response('\uFEFF' + csv, { // the BOM makes Excel read accents correctly
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="guests-${new Date().toISOString().slice(0, 10)}.csv"`,
        'Cache-Control': 'no-store',
      },
    })
  })
}
