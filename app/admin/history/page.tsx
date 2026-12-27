import type { ReactNode } from 'react'
import Link from 'next/link'
import { AdminMain, Card, PageHeader, TD, TH } from '@/components/admin/AdminUi'
import { isUuid } from '@/lib/admin-api'
import { requireAdminPage } from '@/lib/admin-auth'
import { formatDateTime } from '@/lib/admin-format'
import { STAGE_LABELS, toStage } from '@/lib/admin-review'
import { createAdminClient } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'

const PAGE_SIZE = 50

interface AuditRow {
  id: string; admin_email: string | null; action: string; target_type: string; target_id: string | null
  details: Record<string, unknown> | null; created_at: string
}
interface JobRow { id: string; job: string; submitted: number; total: number; failed: number; errors: unknown; created_at: string }

const ACTIONS: Record<string, string> = {
  create: 'Created', update: 'Changed', delete: 'Deleted', export: 'Exported', review: 'Set the decision for',
  resend_parent_email: 'Sent the parent email again for', assign_track: 'Set the track of', assign_cohort: 'Set the cohort of',
  unlock_retake: 'Reset the test of', mark_test: 'Marked as a test record:', unmark_test: 'Unmarked as a test record:',
}
const TARGETS: Record<string, string> = {
  user: 'a user', candidate: 'a candidate', cohort: 'a cohort', guests: 'the guest list', candidates: 'the candidate list',
  assessments: 'a guest assessment', personality_assessments: 'a guest personality assessment',
}
const JOBS: Record<string, string> = {
  'index-urls': 'Pages sent to Google', indexnow: 'Pages sent to Bing', 'assessment-reminder': 'Reminder emails',
  ai_credit_alert: 'AI credit alert emails', 'health-check': 'Daily check that tests work',
}

function detail({ action, details }: AuditRow) {
  if (action === 'review') return STAGE_LABELS[toStage(details?.stage)]
  if (action === 'export') return `${details?.rows ?? 0} rows`
  return typeof details?.name === 'string' ? details.name : ''
}

/** Why sends failed, each reason once. Jobs that keep no reasons return nothing. */
function reasons(errors: unknown): string[] {
  if (!Array.isArray(errors)) return []
  const texts = errors.map((e) => (typeof e?.error === 'string' ? [e.kind, e.error].filter(Boolean).join(': ') : ''))
  return [...new Set(texts.filter(Boolean))].slice(0, 3)
}

function Table({ heads, empty, children }: { heads: string[]; empty: string | null; children: ReactNode }) {
  if (empty) return <p className="p-8 text-center text-sm text-[#64748B]">{empty}</p>
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead><tr className="border-b border-[#E2E6EF]">{heads.map((h) => <th key={h} className={TH}>{h}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

const ROW = 'border-b border-[#E2E6EF] last:border-0'

export default async function AdminHistoryPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  await requireAdminPage()
  const page = Math.max(1, Math.floor(Number((await searchParams).page)) || 1)
  const start = (page - 1) * PAGE_SIZE
  const db = createAdminClient()

  // One row more than a page shows whether there are older ones.
  const [audit, jobs] = await Promise.all([
    db.from('admin_audit_log').select('id, admin_email, action, target_type, target_id, details, created_at')
      .order('created_at', { ascending: false }).order('id').range(start, start + PAGE_SIZE),
    db.from('cron_logs').select('id, job, submitted, total, failed, errors, created_at').order('created_at', { ascending: false }).limit(20),
  ])
  const rows = (audit.data ?? []) as AuditRow[]
  const jobRows = (jobs.data ?? []) as JobRow[]

  return (
    <AdminMain>
      <PageHeader title="History" subtitle="What admins changed, and what ran by itself · times are UTC" />

      <Card title="Automatic jobs" subtitle="Last 20 runs" padded={false}>
        <Table heads={['Job', 'When', 'Done', 'Failed']} empty={jobs.error ? `Could not load: ${jobs.error.message}` : jobRows.length ? null : 'No runs recorded yet.'}>
          {jobRows.map((j) => (
            <tr key={j.id} className={ROW}>
              <td className={`${TD} font-medium !text-[#0F172A]`}>{JOBS[j.job] ?? j.job}</td>
              <td className={`${TD} whitespace-nowrap`}>{formatDateTime(j.created_at)}</td>
              <td className={`${TD} tabular-nums`}>{j.submitted} of {j.total}</td>
              <td className={`${TD} tabular-nums ${j.failed > 0 ? 'font-semibold !text-red-600' : ''}`}>{j.failed}
                {reasons(j.errors).map((r) => <p key={r} className="max-w-md break-words text-xs font-normal">{r}</p>)}
              </td>
            </tr>
          ))}
        </Table>
      </Card>

      <Card title="Admin actions" padded={false}>
        <Table heads={['When', 'Admin', 'Action', 'Details']} empty={audit.error ? `Could not load: ${audit.error.message}` : rows.length ? null : page > 1 ? 'Nothing older.' : 'No actions recorded yet.'}>
          {rows.slice(0, PAGE_SIZE).map((a) => {
            const target = TARGETS[a.target_type] ?? a.target_type
            return (
              <tr key={a.id} className={ROW}>
                <td className={`${TD} whitespace-nowrap`}>{formatDateTime(a.created_at)}</td>
                <td className={TD}>{a.admin_email ?? '—'}</td>
                <td className={`${TD} !text-[#0F172A]`}>
                  {ACTIONS[a.action] ?? a.action}{' '}
                  {a.target_type === 'candidate' && isUuid(a.target_id)
                    ? <Link href={`/admin/internship/${a.target_id}`} className="font-medium text-[#4F46E5] hover:underline">{target}</Link>
                    : target}
                </td>
                <td className={TD}>{detail(a) || '—'}</td>
              </tr>
            )
          })}
        </Table>
        {(page > 1 || rows.length > PAGE_SIZE) && (
          <nav aria-label="Pages" className="flex items-center justify-between px-5 py-3 border-t border-[#E2E6EF] text-xs font-semibold text-[#4F46E5]">
            {page > 1 ? <Link href={`/admin/history?page=${page - 1}`}>← Newer</Link> : <span />}
            {rows.length > PAGE_SIZE ? <Link href={`/admin/history?page=${page + 1}`}>Older →</Link> : <span />}
          </nav>
        )}
      </Card>
    </AdminMain>
  )
}
