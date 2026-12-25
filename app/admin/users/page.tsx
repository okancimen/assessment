import UsersTable from '@/components/admin/UsersTable'
import { AdminMain, Card, PageHeader, Stats } from '@/components/admin/AdminUi'
import { requireAdminPage } from '@/lib/admin-auth'
import { buildUserRows, loadActivity } from '@/lib/admin-data'
import { createAdminClient } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'

export default async function AdminUsersPage() {
  await requireAdminPage()
  const data = await loadActivity(createAdminClient())
  const rows = buildUserRows(data, data.users).sort((a, b) => b.created_at.localeCompare(a.created_at))

  return (
    <AdminMain>
      <PageHeader title="Users" subtitle="Everyone with an account, newest first" />
      <Stats items={[
        { label: 'Accounts', value: rows.length },
        { label: 'With a child added', value: rows.filter((u) => u.children > 0).length },
        { label: 'Started an assessment', value: rows.filter((u) => u.assessmentTypes.length > 0).length },
        { label: 'Completed an assessment', value: rows.filter((u) => u.completed > 0).length },
      ]} />
      <Card title="All users" padded={false}>
        <UsersTable users={rows} emptyMessage="No users yet" />
      </Card>
    </AdminMain>
  )
}
