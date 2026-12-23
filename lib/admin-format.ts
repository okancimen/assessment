// Date and label helpers shared by admin server and client code. Admin dates are always UTC,
// so that a list, a chart and a detail page never disagree about the day.

const DAY_MS = 24 * 60 * 60 * 1000
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

export function toDateStr(d: Date) {
  return d.toISOString().slice(0, 10)
}

export function daysAgo(n: number) {
  return toDateStr(new Date(Date.now() - n * DAY_MS))
}

/** Inclusive range covering the last `days` days, today included. */
export function lastDays(days: number) {
  return { from: daysAgo(days - 1), to: daysAgo(0) }
}

function validDate(s: string | undefined): s is string {
  if (!s || !DATE_RE.test(s)) return false
  const d = new Date(s + 'T00:00:00Z')
  return !Number.isNaN(d.getTime()) && toDateStr(d) === s
}

/** Reads ?from&to, falling back when they are missing, malformed or reversed. */
export function parseRange(params: { from?: string; to?: string }) {
  const { from, to } = validDate(params.from) && validDate(params.to) && params.from <= params.to
    ? { from: params.from, to: params.to }
    : lastDays(30)
  return { from, to, fromISO: from + 'T00:00:00.000Z', toISO: to + 'T23:59:59.999Z' }
}

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) {
  return new Date(iso).toLocaleDateString('en-GB', { ...opts, timeZone: 'UTC' })
}

export function formatDateTime(iso: string) {
  return `${new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })} UTC`
}

export function formatRange(from: string, to: string) {
  return from === to ? formatDate(from) : `${formatDate(from)} – ${formatDate(to)}`
}

export const ASSESSMENT_TYPE_LABELS: Record<string, string> = {
  academic: 'Academic',
  personality: 'Personality',
  internship: 'Internship',
  internship_university: 'University',
}

export const ASSESSMENT_TYPE_STYLES: Record<string, string> = {
  academic: 'bg-blue-50 text-blue-600',
  personality: 'bg-emerald-50 text-emerald-600',
  internship: 'bg-purple-50 text-purple-600',
  internship_university: 'bg-fuchsia-50 text-fuchsia-700',
}
