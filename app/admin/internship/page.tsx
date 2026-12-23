import { Suspense } from 'react'
import Link from 'next/link'
import InternshipFilterBar from '@/components/admin/InternshipFilterBar'
import { AdminMain, Card, PageHeader, ProgressBar, Stats, StatusBadge, TD, TH } from '@/components/admin/AdminUi'
import { requireAdminPage } from '@/lib/admin-auth'
import { listCandidates } from '@/lib/admin-candidates'
import { formatDate } from '@/lib/admin-format'
import { createAdminClient } from '@/lib/supabase/admin'
import { INTERNSHIP_TRACK_LABELS } from '@/types'

export const dynamic = 'force-dynamic'

function scoreColor(overall: number) {
  return overall >= 70 ? '!text-emerald-700' : overall >= 45 ? '!text-amber-700' : '!text-red-600'
}

export default async function AdminInternshipPage({ searchParams }: {
  searchParams: Promise<{ status?: string; track?: string; cohort_id?: string; kind?: string; test?: string }>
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

  const filtered = candidates.filter((c) =>
    (!filters.kind || c.kind === filters.kind) &&
    (!filters.status || c.status === filters.status) &&
    (!filters.track || c.track === filters.track) &&
    (!filters.cohort_id || (filters.cohort_id === 'none' ? !c.cohortId : c.cohortId === filters.cohort_id)))

  return (
    <AdminMain>
      <PageHeader title="Internship candidates" subtitle={testCount && filters.test !== '1' ? `${testCount} test ${testCount === 1 ? 'record' : 'records'} hidden` : undefined} />

      <Stats items={[
        { label: 'Total', value: candidates.length },
        { label: 'Completed', value: withStatus('completed') },
        { label: 'In progress', value: withStatus('in_progress') },
        { label: 'Pending', value: withStatus('pending') },
      ]} />

      <Card title="Candidates" subtitle={filtered.length === candidates.length ? undefined : `${filtered.length} of ${candidates.length}`} padded={false}>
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
                  {['Name', 'School or university', 'Track', 'Cohort', 'Applied', 'Progress', 'Score', 'Status'].map((h) => <th key={h} className={TH}>{h}</th>)}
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
                    <td className={TD}><ProgressBar pct={c.progress} status={c.status} /></td>
                    <td className={`${TD} font-bold tabular-nums ${c.overall == null ? '' : scoreColor(c.overall)}`}>{c.overall ?? '—'}</td>
                    <td className={TD}><StatusBadge status={c.status} /></td>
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
