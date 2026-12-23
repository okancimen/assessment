import { Suspense } from 'react'
import Link from 'next/link'
import DateRangePicker from '@/components/admin/DateRangePicker'
import FunnelChart from '@/components/admin/FunnelChart'
import GuestAssessmentsTable from '@/components/admin/GuestAssessmentsTable'
import GuestFilters from '@/components/admin/GuestFilters'
import { AdminAssessmentsChart } from '@/components/admin/AdminCharts'
import { AdminMain, BUTTON_PLAIN, Card, PageHeader, Stats } from '@/components/admin/AdminUi'
import { requireAdminPage } from '@/lib/admin-auth'
import { buildDaily } from '@/lib/admin-data'
import { formatRange, lastDays, parseRange } from '@/lib/admin-format'
import { dropOffSteps, filterGuests, guestsInPeriod, loadGuests, type GuestFilters as Filters } from '@/lib/admin-guests'
import { createAdminClient } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'

const PAGE_SIZE = 50

export default async function AdminGuestsPage({ searchParams }: { searchParams: Promise<Filters & { page?: string }> }) {
  await requireAdminPage()
  const { page: pageParam, ...raw } = await searchParams

  // Without a period in the address, show all time.
  const range = raw.from || raw.to ? parseRange(raw) : null
  const filters: Filters = { ...raw, from: range?.from, to: range?.to }

  const guests = guestsInPeriod(await loadGuests(createAdminClient()), filters)
  const filtered = filterGuests(guests, filters)
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const page = Math.min(pages, Math.max(1, Math.floor(Number(pageParam)) || 1))
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const query = (extra: Record<string, string> = {}) => new URLSearchParams(
    Object.entries({ ...filters, ...extra }).filter((e): e is [string, string] => typeof e[1] === 'string' && e[1] !== ''),
  ).toString()

  const completed = guests.filter((g) => g.status === 'completed').length
  const emails = guests.filter((g) => g.guest_email).length
  const claimed = guests.filter((g) => g.claimed).length
  const share = (n: number) => guests.length ? `${Math.round((n / guests.length) * 100)}% of started` : undefined

  const chart = range ?? lastDays(30)
  const daily = buildDaily(chart.from, chart.to, {
    started: guests.map((g) => g.created_at),
    completed: guests.filter((g) => g.status === 'completed').map((g) => g.created_at),
  })

  return (
    <AdminMain>
      <PageHeader title="Guests" subtitle={`Assessments started without an account · ${range ? formatRange(range.from, range.to) : 'all time'}`}>
        <Suspense><DateRangePicker key={`${range?.from}-${range?.to}`} from={range?.from ?? ''} to={range?.to ?? ''} allowAll /></Suspense>
      </PageHeader>

      <Stats items={[
        { label: 'Started', value: guests.length },
        { label: 'Completed', value: completed, hint: share(completed) },
        { label: 'Left an email', value: emails, hint: share(emails) },
        { label: 'Created an account', value: claimed, hint: share(claimed) },
      ]} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card title="Where academic guests stop" subtitle="How many got at least this far">
          <FunnelChart steps={dropOffSteps(guests, 'academic')} unit="of started" />
        </Card>
        <Card title="Where personality guests stop" subtitle="How many got at least this far">
          <FunnelChart steps={dropOffSteps(guests, 'personality')} unit="of started" />
        </Card>
      </div>

      <Card title="Guests per day" subtitle={`By start date, and how many of those finished${range ? '' : ' · last 30 days'}`}>
        <AdminAssessmentsChart data={daily} />
      </Card>

      <Card
        title="All guests"
        subtitle={filtered.length === guests.length ? `${guests.length} total` : `${filtered.length} of ${guests.length}`}
        action={<a href={`/api/admin/guests/export?${query()}`} className={BUTTON_PLAIN}>Export CSV</a>}
        padded={false}
      >
        <GuestFilters filters={filters} />
        <GuestAssessmentsTable assessments={visible} />
        {pages > 1 && (
          <nav aria-label="Pages" className="flex items-center justify-between px-5 py-3 border-t border-[#E2E6EF] text-xs text-[#475569]">
            {page > 1 ? <Link className="font-semibold text-[#4F46E5]" href={`/admin/guests?${query({ page: String(page - 1) })}`}>← Newer</Link> : <span />}
            <span>Page {page} of {pages}</span>
            {page < pages ? <Link className="font-semibold text-[#4F46E5]" href={`/admin/guests?${query({ page: String(page + 1) })}`}>Older →</Link> : <span />}
          </nav>
        )}
      </Card>
    </AdminMain>
  )
}
