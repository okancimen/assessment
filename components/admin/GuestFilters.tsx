import { FIELD, BUTTON, BUTTON_PLAIN } from '@/components/admin/AdminUi'
import { ASSESSMENT_TYPE_LABELS } from '@/lib/admin-format'
import type { GuestFilters as Filters } from '@/lib/admin-guests'
import Link from 'next/link'

/** A plain GET form, so the filters live in the address and work with the back button. */
export default function GuestFilters({ filters }: { filters: Filters }) {
  const { q = '', status = '', type = '', from, to } = filters
  const period = from && to ? `?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}` : ''
  return (
    <form action="/admin/guests" key={`${q}|${status}|${type}`} className="flex flex-wrap items-center gap-2 px-4 sm:px-5 py-3 border-b border-[#E2E6EF]">
      {from && to && <><input type="hidden" name="from" value={from} /><input type="hidden" name="to" value={to} /></>}
      <input type="search" name="q" defaultValue={q} aria-label="Search guests" placeholder="Name, email or place" className={`${FIELD} w-full sm:w-56`} />
      <select name="type" defaultValue={type} aria-label="Assessment type" className={FIELD}>
        <option value="">All types</option>
        <option value="academic">{ASSESSMENT_TYPE_LABELS.academic}</option>
        <option value="personality">{ASSESSMENT_TYPE_LABELS.personality}</option>
      </select>
      <select name="status" defaultValue={status} aria-label="Status" className={FIELD}>
        <option value="">All statuses</option>
        <option value="completed">Completed</option>
        <option value="in_progress">In progress</option>
        <option value="pending">Pending</option>
        <option value="claimed">Now has account</option>
      </select>
      <button className={BUTTON}>Filter</button>
      {(q || status || type) && <Link href={`/admin/guests${period}`} className={BUTTON_PLAIN}>Clear</Link>}
    </form>
  )
}
