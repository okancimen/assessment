import { Suspense } from 'react'
import Link from 'next/link'
import InternshipFilterBar from '@/components/admin/InternshipFilterBar'
import { AdminMain, BUTTON_PLAIN, Card, PageHeader, ProgressBar, StageBadge, Stats, StatusBadge, TD, TH } from '@/components/admin/AdminUi'
import { requireAdminPage } from '@/lib/admin-auth'
import { filterCandidates, listCandidates, type CandidateFilters } from '@/lib/admin-candidates'
import { formatDate } from '@/lib/admin-format'
import { PARENT_LABELS } from '@/lib/admin-review'
import { createAdminClient } from '@/lib/supabase/admin'
import { INTERNSHIP_TRACK_LABELS } from '@/types'

export const dynamic = 'force-dynamic'

function scoreColor(overall: number) {
  return overall >= 70 ? '!text-emerald-700' : overall >= 45 ? '!text-amber-700' : '!text-red-600'
}

export default async function AdminInternshipPage({ searchParams }: {
  searchParams: Promise<CandidateFilters>
}) {
  await requireAdminPage()
  const filters = await searchParams
  const db = createAdminClient()

  const [everyone, cohorts] = await Promise.all([
    listCandidates(db),
    db.from('cohorts').select('id, name').order('start_date', { ascending: false }),
  ])
  if (cohorts.error) throw new Error(`Database error: ${cohorts.error.message}`)

  const testCount = everyone.filter((c) => c.isTest).length
  const candidates = filters.test === '1' ? everyone : everyone.filter((c) => !c.isTest)
  const withStatus = (s: string) => candidates.filter((c) => c.status === s).length

  const filtered = filterCandidates(everyone, filters)
  const query = new URLSearchParams(Object.entries(filters).filter((e): e is [string, string] => typeof e[1] === 'string' && e[1] !== '')).toString()

  return (
    <AdminMain>
      <PageHeader title="Internship candidates" subtitle={testCount && filters.test !== '1' ? `${testCount} test ${testCount === 1 ? 'record' : 'records'} hidden` : undefined} />

      <Stats items={[
        { label: 'Total', value: candidates.length },
        { label: 'Completed', value: withStatus('completed') },
        { label: 'In progress', value: withStatus('in_progress') },
        { label: 'Pending', value: withStatus('pending') },
      ]} />

      <Card title="Candidates" subtitle={filtered.length === candidates.length ? undefined : `${filtered.length} of ${candidates.length}`} action={<a href={`/api/admin/internship/export?${query}`} className={BUTTON_PLAIN}>Export CSV</a>} padded={false}>
        <Suspense><InternshipFilterBar cohorts={cohorts.data ?? []} testCount={testCount} /></Suspense>
        {filtered.length === 0 ? (
          <p className="p-10 text-center text-sm text-[#64748B]">
            {candidates.length ? 'No candidates match the selected filters.' : 'No applications yet.'}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E6EF]">
                  {['Name', 'School or university', 'Track', 'Cohort', 'Applied', 'Status', 'Score', 'Parent', 'Decision'].map((h) => <th key={h} className={TH}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.assessmentId} className="border-b border-[#E2E6EF] last:border-0 hover:bg-[#F8FAFC]">
                    <td className={TD}>
                      <Link href={`/admin/internship/${c.assessmentId}`} className="font-medium text-[#0F172A] hover:text-[#4F46E5] hover:underline">{c.name}</Link>
                      {c.isTest && <span className="ml-1.5 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">Test</span>}
                    </td>
                    <td className={TD}>{c.school}<span className="block text-[11px] text-[#64748B]">{c.kind === 'university' ? 'University · ' : ''}{c.yearGroup}</span></td>
                    <td className={TD}>
                      {c.track ? INTERNSHIP_TRACK_LABELS[c.track] ?? c.track : '—'}
                      {c.assignedTrack && <span className="block text-[11px] text-[#4F46E5]">Set by admin</span>}
                    </td>
                    <td className={TD}>{c.cohortName ?? '—'}</td>
                    <td className={`${TD} whitespace-nowrap`}>{formatDate(c.appliedAt)}</td>
                    <td className={TD}>
                      <StatusBadge status={c.status} />
                      {c.status === 'in_progress' && <div className="mt-1.5"><ProgressBar pct={c.progress} status={c.status} /></div>}
                    </td>
                    <td className={`${TD} font-bold tabular-nums ${c.overall == null ? '' : scoreColor(c.overall)}`}>{c.overall ?? '—'}</td>
                    <td className={`${TD} whitespace-nowrap ${c.parent === 'waiting' || c.parent === 'missing' ? '!text-amber-700 font-medium' : ''}`}>{PARENT_LABELS[c.parent]}</td>
                    <td className={TD}><StageBadge stage={c.stage} />{c.hasNote && <span className="block mt-1 text-[11px] text-[#64748B]">Has a note</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </AdminMain>
  )
}
