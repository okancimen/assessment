import { Suspense } from 'react'
import DateRangePicker from '@/components/admin/DateRangePicker'
import UsersTable, { type AdminUser } from '@/components/admin/UsersTable'
import { AdminMain, Card, PageHeader, Stats } from '@/components/admin/AdminUi'
import { requireAdminPage } from '@/lib/admin-auth'
import { buildUserRows, inRange, loadActivity } from '@/lib/admin-data'
import { formatRange, parseRange } from '@/lib/admin-format'
import { createAdminClient } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'

export default async function ActiveUsersPage({ searchParams }: { searchParams: Promise<{ from?: string; to?: string }> }) {
  await requireAdminPage()
  const { from, to, fromISO, toISO } = parseRange(await searchParams)

  const data = await loadActivity(createAdminClient())
  const started = data.activity.filter((a) => inRange(a.created_at, fromISO, toISO))
  const activeIds = new Set(started.flatMap((a) => a.userIds))
  const completedIds = new Set(
    data.activity.filter((a) => inRange(a.completed_at, fromISO, toISO)).flatMap((a) => (a.userIds.length ? a.userIds : [a.id])),
  )

  const lastStarted = new Map<string, string>()
  for (const a of data.activity) {
    for (const uid of a.userIds) {
      if (a.created_at > (lastStarted.get(uid) ?? '')) lastStarted.set(uid, a.created_at)
    }
  }

  const activeUsers = data.users.filter((u) => activeIds.has(u.id))
  const lastSignIn = new Map(activeUsers.map((u) => [u.id, u.last_sign_in_at ?? '']))
  const registered: AdminUser[] = buildUserRows(data, activeUsers).map((u) => ({
    ...u,
    last_active_at: [lastStarted.get(u.id) ?? '', lastSignIn.get(u.id) ?? '', u.created_at]
      .filter(Boolean)
      .reduce((a, b) => (Date.parse(b) > Date.parse(a) ? b : a)),
  }))

  // A guest has no account, so each unclaimed assessment counts as one guest.
  const guests: AdminUser[] = started.filter((a) => a.userIds.length === 0).map((a) => ({
    id: a.id,
    email: '',
    full_name: a.guest_name,
    created_at: a.created_at,
    last_active_at: a.created_at,
    children: 0,
    completed: a.status === 'completed' ? 1 : 0,
    assessmentTypes: [a.type],
    location: null,
    role: 'guest',
  }))

  const all = [...registered, ...guests].sort((a, b) => Date.parse(b.last_active_at!) - Date.parse(a.last_active_at!))
  const period = formatRange(from, to)

  return (
    <AdminMain>
      <PageHeader title="Active users" subtitle={`${period} · days are UTC`}>
        <Suspense><DateRangePicker key={`${from}-${to}`} from={from} to={to} /></Suspense>
      </PageHeader>

      <Stats items={[
        { label: 'Active users', value: all.length, hint: 'Started an assessment' },
        { label: 'With an account', value: registered.length },
        { label: 'Guests', value: guests.length },
        { label: 'Completed one', value: all.filter((u) => completedIds.has(u.id)).length, hint: 'Within this period' },
      ]} />

      <Card title="Active users" subtitle="Everyone who started an assessment in this period, most recent first" padded={false}>
        <UsersTable key={`${from}-${to}`} users={all} emptyMessage="No assessments started in this period" />
      </Card>
    </AdminMain>
  )
}
