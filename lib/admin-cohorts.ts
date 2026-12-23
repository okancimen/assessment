type Parsed = { error: string } | { values: { name: string; start_date: string; description: string | null } }

export function parseCohort(body: { name?: unknown; start_date?: unknown; description?: unknown }): Parsed {
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const startDate = typeof body.start_date === 'string' ? body.start_date : ''
  const description = typeof body.description === 'string' ? body.description.trim() : ''
  if (!name) return { error: 'Enter a cohort name.' }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || Number.isNaN(Date.parse(startDate))) return { error: 'Enter a valid start date.' }
  return { values: { name, start_date: startDate, description: description || null } }
}
