'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowLeft, Briefcase, ClipboardList, Clock, GraduationCap, History, LayoutDashboard, Users } from 'lucide-react'

const NAV = [
  { href: '/admin',            label: 'Overview',     icon: LayoutDashboard },
  { href: '/admin/users',      label: 'Users',        icon: Users },
  { href: '/admin/active',     label: 'Active',       icon: Clock },
  { href: '/admin/guests',     label: 'Guests',       icon: ClipboardList },
  { href: '/admin/internship', label: 'Candidates',   icon: Briefcase },
  { href: '/admin/cohorts',    label: 'Cohorts',      icon: GraduationCap },
  { href: '/admin/history',    label: 'History',      icon: History },
]

/** A side menu on wide screens, and a scrolling bar across the top on phones and tablets. */
export default function AdminSidebar() {
  const path = usePathname()
  return (
    <aside className="bg-[#19243A] lg:w-[220px] lg:min-h-screen flex-shrink-0 flex flex-col">
      <div className="px-4 lg:px-5 py-3 lg:py-[22px] flex items-center gap-2.5 border-b border-white/5">
        <span className="text-sm font-semibold text-white tracking-tight">Eduentry</span>
        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#C9883A] text-white">admin</span>
        <Link href="/dashboard" className="lg:hidden ml-auto text-xs text-[#CBD5E1] hover:text-white">Exit admin</Link>
      </div>

      <nav aria-label="Admin" className="flex lg:flex-col gap-1 px-3 py-2 lg:py-5 overflow-x-auto lg:flex-1">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = href === '/admin' ? path === href : path.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`flex items-center gap-2.5 px-2 sm:px-3 py-2 lg:py-2.5 rounded-lg text-[13px] sm:text-sm font-medium whitespace-nowrap transition-colors ${
                active ? 'bg-white/10 text-white' : 'text-[#A3B1C6] hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon size={15} strokeWidth={1.75} className="hidden sm:block" />
              {label}
            </Link>
          )
        })}
      </nav>

      <Link href="/dashboard" className="hidden lg:flex items-center gap-2 px-6 pb-6 text-xs text-[#A3B1C6] hover:text-white">
        <ArrowLeft size={13} /> Exit admin
      </Link>
    </aside>
  )
}
