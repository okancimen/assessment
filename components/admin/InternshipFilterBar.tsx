'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { FIELD } from '@/components/admin/AdminUi'
import { STAGES, STAGE_LABELS } from '@/lib/admin-review'
import { INTERNSHIP_TRACKS, INTERNSHIP_TRACK_LABELS } from '@/types'

export default function InternshipFilterBar({ cohorts, testCount }: { cohorts: { id: string; name: string }[]; testCount: number }) {
  const router = useRouter()
  const sp = useSearchParams()

  function update(key: string, value: string) {
    const params = new URLSearchParams(sp.toString())
    if (value) params.set(key, value)
    else params.delete(key)
    router.push(`/admin/internship?${params.toString()}`)
  }

  const select = (key: string, label: string, options: [string, string][]) => (
    <select aria-label={label} value={sp.get(key) ?? ''} onChange={(e) => update(key, e.target.value)} className={FIELD}>
      <option value="">{label}</option>
      {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
    </select>
  )

  return (
    <div className="flex flex-wrap items-center gap-2 px-4 sm:px-5 py-3 border-b border-[#E2E6EF]">
      <form
        key={sp.get('q') ?? ''}
        role="search"
        onSubmit={(e) => { e.preventDefault(); update('q', String(new FormData(e.currentTarget).get('q') ?? '').trim()) }}
        className="w-full sm:w-auto"
      >
        <input type="search" name="q" defaultValue={sp.get('q') ?? ''} aria-label="Search candidates" placeholder="Name, email or school, then Enter" className={`${FIELD} w-full sm:w-64`} />
      </form>
      {select('kind', 'School and university', [['school', 'School'], ['university', 'University']])}
      {select('status', 'All statuses', [['completed', 'Completed'], ['in_progress', 'In progress'], ['pending', 'Pending']])}
      {select('stage', 'All decisions', STAGES.map((s) => [s, STAGE_LABELS[s]]))}
      {select('parent', 'Any parent agreement', [['needed', 'Still needed'], ['agreed', 'Agreed']])}
      {select('track', 'All tracks', INTERNSHIP_TRACKS.map((t) => [t, INTERNSHIP_TRACK_LABELS[t]]))}
      {select('cohort_id', 'All cohorts', [['none', 'No cohort'], ...cohorts.map((c): [string, string] => [c.id, c.name])])}
      {select('sort', 'Newest first', [['score', 'Highest score first']])}
      {testCount > 0 && (
        <label className="flex items-center gap-2 text-sm text-[#475569] ml-1">
          <input type="checkbox" checked={sp.get('test') === '1'} onChange={(e) => update('test', e.target.checked ? '1' : '')} />
          Show test records ({testCount})
        </label>
      )}
    </div>
  )
}
