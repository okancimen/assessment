import { Suspense } from 'react'
import Link from 'next/link'
import DateRangePicker from '@/components/admin/DateRangePicker'
import FunnelChart from '@/components/admin/FunnelChart'
import UsersTable from '@/components/admin/UsersTable'
import { AdminAssessmentsChart, AdminGrowthChart } from '@/components/admin/AdminCharts'
import { AdminMain, Card, PageHeader, Stats } from '@/components/admin/AdminUi'
import { requireAdminPage } from '@/lib/admin-auth'
import { loadAttention } from '@/lib/admin-attention'
import { buildDaily, buildUserRows, inRange, loadActivity } from '@/lib/admin-data'
import { formatRange, parseRange } from '@/lib/admin-format'
import { loadGuests } from '@/lib/admin-guests'
import { createAdminClient } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ from?: string; to?: string }> }) {
  await requireAdminPage()
  const { from, to, fromISO, toISO } = parseRange(await searchParams)
  const db = createAdminClient()

  const [data, guests, childDates, attention] = await Promise.all([
    loadActivity(db),
    loadGuests(db),
    db.from('children').select('id', { count: 'exact', head: true }).gte('created_at', fromISO).lte('created_at', toISO),
    loadAttention(db),
  ])
  if (childDates.error) throw new Error(`Database error: ${childDates.error.message}`)

  const { users, activity } = data
  const newUsers = users
    .filter((u) => inRange(u.created_at, fromISO, toISO))
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
  const started = activity.filter((a) => inRange(a.created_at, fromISO, toISO))
  const completed = activity.filter((a) => inRange(a.completed_at, fromISO, toISO))

  // The funnel follows the people who registered in this period, whatever date they did each step.
  const rows = buildUserRows(data, newUsers)
  const funnel = [
    { label: 'Registered',              count: rows.length,                                              color: '#4F46E5' },
    { label: 'Added a child',           count: rows.filter((u) => u.role !== 'none').length,             color: '#0D9488' },
    { label: 'Started an assessment',   count: rows.filter((u) => u.assessmentTypes.length > 0).length,  color: '#7C3AED' },
    { label: 'Completed an assessment', count: rows.filter((u) => u.completed > 0).length,               color: '#22C55E' },
  ]

  const daily = buildDaily(from, to, {
    users: newUsers.map((u) => u.created_at),
    started: started.map((a) => a.created_at),
    completed: completed.map((a) => a.completed_at!),
  })

  const claimed = guests.filter((g) => g.claimed).length
  const guestShare = (n: number) => guests.length ? `${Math.round((n / guests.length) * 100)}% of guests` : undefined
  const guestCompleted = guests.filter((g) => g.status === 'completed').length
  const guestEmails = guests.filter((g) => g.guest_email).length
  const period = formatRange(from, to)

  return (
    <AdminMain>
      <PageHeader title="Overview" subtitle={`${period} · days are UTC`}>
        <Suspense><DateRangePicker key={`${from}-${to}`} from={from} to={to} /></Suspense>
      </PageHeader>

      {attention.length > 0 && (
        <Card title="Needs attention" padded={false}>
          <ul>
            {attention.map((a) => (
              <li key={a.text} className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 border-b border-[#E2E6EF] last:border-0 text-sm text-[#0F172A]">
                {a.text}
                <Link href={a.href} className="font-semibold text-[#4F46E5] hover:underline whitespace-nowrap">{a.link}</Link>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Stats items={[
        { label: 'New registrations', value: newUsers.length },
        { label: 'Children added', value: childDates.count ?? 0 },
        { label: 'Assessments started', value: started.length, hint: 'Accounts and guests' },
        { label: 'Assessments completed', value: completed.length, hint: 'Accounts and guests' },
      ]} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <Card title="Daily registrations"><AdminGrowthChart data={daily} /></Card>
        </div>
        <Card title="From registration to result" subtitle="People who registered in this period">
          <FunnelChart steps={funnel} unit="of registered" />
        </Card>
      </div>

      <Card title="Assessments started and completed" subtitle="All types, accounts and guests"><AdminAssessmentsChart data={daily} /></Card>

      <div className="space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-sm font-semibold text-[#0F172A]">Guests, all time</h2>
          <Link href="/admin/guests" className="text-xs font-semibold text-[#4F46E5] hover:underline">See where they stop</Link>
        </div>
        <Stats items={[
          { label: 'Started', value: guests.length },
          { label: 'Completed', value: guestCompleted, hint: guestShare(guestCompleted) },
          { label: 'Left an email', value: guestEmails, hint: guestShare(guestEmails) },
          { label: 'Created an account', value: claimed, hint: guestShare(claimed) },
        ]} />
      </div>

      <Card title="New registrations" subtitle={`${rows.length} in ${period}`} padded={false}>
        <UsersTable key={`${from}-${to}`} users={rows} />
      </Card>
    </AdminMain>
  )
}
