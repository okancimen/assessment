import type { Metadata } from 'next'
import AdminSidebar from '@/components/admin/AdminSidebar'
import { requireAdminPage } from '@/lib/admin-auth'

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
}

// Pages that load data on the server also check for themselves: a layout does not
// run again when moving between pages.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdminPage()
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#F4F5F7]">
      <AdminSidebar />
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  )
}
