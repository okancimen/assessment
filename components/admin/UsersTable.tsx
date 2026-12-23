'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Search, Trash2 } from 'lucide-react'
import DeleteUserDialog from '@/components/admin/DeleteUserDialog'
import { TD, TH, TypeBadge } from '@/components/admin/AdminUi'
import { formatDate } from '@/lib/admin-format'

export interface AdminUser {
  id: string
  email: string
  full_name: string | null
  created_at: string
  last_active_at?: string
  children: number
  completed: number
  assessmentTypes: string[]
  location: { country: string | null; city: string | null } | null
  role: 'parent' | 'student' | 'both' | 'none' | 'guest'
}

const PAGE_SIZE = 50
const None = () => <span className="text-[#94A3B8]">—</span>

function Avatar({ seed }: { seed: string }) {
  const initials = seed.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase() || '?'
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 360
  return (
    <span aria-hidden className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0" style={{ backgroundColor: `hsl(${h}, 45%, 40%)` }}>
      {initials}
    </span>
  )
}

export default function UsersTable({ users, emptyMessage = 'No users registered in this period' }: { users: AdminUser[]; emptyMessage?: string }) {
  const [query, setQuery] = useState('')
  const [shown, setShown] = useState(PAGE_SIZE)
  const [target, setTarget] = useState<AdminUser | null>(null)
  const [removed, setRemoved] = useState<Set<string>>(new Set())
  const [notice, setNotice] = useState('')
  const showLastActive = users.some((u) => u.last_active_at != null)

  const needle = query.trim().toLowerCase()
  const filtered = users.filter((u) => !removed.has(u.id) &&
    (!needle || u.email.toLowerCase().includes(needle) || (u.full_name ?? '').toLowerCase().includes(needle)))

  return (
    <div>
      <div className="px-4 sm:px-5 py-3 border-b border-[#E2E6EF]">
        <div className="relative max-w-xs">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748B]" />
          <input
            type="search"
            aria-label="Search by name or email"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setShown(PAGE_SIZE) }}
            placeholder="Search by name or email"
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
          />
        </div>
        {notice && <p role="status" className="text-xs text-[#475569] mt-2">{notice}</p>}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#E2E6EF]">
              {['User', showLastActive ? 'Last active' : 'Registered', 'Location', 'Assessments', 'Children', 'Completed (all time)'].map((h) => <th key={h} className={TH}>{h}</th>)}
              <th className={TH}><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, shown).map((u) => (
              <tr key={u.id} className="border-b border-[#E2E6EF] last:border-0 hover:bg-[#F8FAFC]">
                <td className="px-4 sm:px-5 py-3.5 whitespace-nowrap">
                  <div className="flex items-center gap-2.5">
                    <Avatar seed={u.full_name || u.email} />
                    <div className="text-xs">
                      {u.role === 'guest' ? (
                        <>
                          <div className="font-medium text-[#0F172A]">{u.full_name || 'No name'}</div>
                          <span className="inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded mt-0.5 bg-amber-50 text-amber-700">Guest</span>
                        </>
                      ) : (
                        <>
                          <Link href={`/admin/users/${u.id}`} className="font-medium text-[#0F172A] hover:text-[#4F46E5] hover:underline">{u.full_name || 'No name'}</Link>
                          <div className="text-[11px] mt-0.5 text-[#64748B]">{u.email}</div>
                        </>
                      )}
                    </div>
                  </div>
                </td>
                <td className={`${TD} whitespace-nowrap`}>{formatDate(showLastActive && u.last_active_at ? u.last_active_at : u.created_at)}</td>
                <td className={`${TD} whitespace-nowrap`}>{[u.location?.city, u.location?.country].filter(Boolean).join(', ') || <None />}</td>
                <td className={TD}>
                  <div className="flex flex-wrap gap-1">
                    {u.assessmentTypes.length === 0 ? <None /> : u.assessmentTypes.map((t) => <TypeBadge key={t} type={t} />)}
                  </div>
                </td>
                <td className={`${TD} tabular-nums`}>{u.role === 'guest' ? <None /> : u.children}</td>
                <td className={`${TD} tabular-nums ${u.completed > 0 ? 'font-semibold !text-emerald-700' : ''}`}>{u.completed}</td>
                <td className="px-4 sm:px-5 py-3.5 text-right">
                  {u.role !== 'guest' && (
                    <button onClick={() => setTarget(u)} aria-label={`Delete ${u.full_name || u.email}`} title="Delete user" className="p-1.5 rounded text-[#94A3B8] hover:text-red-600">
                      <Trash2 size={14} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="px-5 py-10 text-center text-xs text-[#64748B]">{needle ? `No users match "${query}"` : emptyMessage}</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {filtered.length > shown && (
        <button onClick={() => setShown((n) => n + PAGE_SIZE)} className="w-full py-3 text-xs font-semibold text-[#4F46E5] border-t border-[#E2E6EF] hover:bg-[#F8FAFC]">
          Show more ({filtered.length - shown} left)
        </button>
      )}

      {target && (
        <DeleteUserDialog
          key={target.id}
          user={target}
          onClose={() => setTarget(null)}
          onDeleted={(warning) => {
            setRemoved((prev) => new Set(prev).add(target.id))
            setNotice(warning ?? `${target.email} was deleted.`)
            setTarget(null)
          }}
        />
      )}
    </div>
  )
}
