import 'server-only'

type Value = string | number | null | undefined

function cell(value: Value) {
  let s = value == null ? '' : String(value)
  // People type their own names: stop a spreadsheet from running one as a formula.
  if (typeof value === 'string' && /^[=+\-@\t\r]/.test(s)) s = `'${s}`
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

export function csvResponse(name: string, rows: Value[][]) {
  const csv = rows.map((row) => row.map(cell).join(',')).join('\r\n')
  return new Response('\uFEFF' + csv, { // the BOM makes Excel read accents correctly
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${name}-${new Date().toISOString().slice(0, 10)}.csv"`,
      'Cache-Control': 'no-store',
    },
  })
}
