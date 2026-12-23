'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { daysAgo, lastDays } from '@/lib/admin-format'

const INPUT = 'text-xs border border-[#CBD5E1] rounded-full px-3 py-1.5 text-[#0F172A] bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]'

/** Sets ?from&to in the address. Days are UTC. With `allowAll`, the period can be cleared. */
export default function DateRangePicker({ from, to, allowAll = false }: { from: string; to: string; allowAll?: boolean }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [customFrom, setCustomFrom] = useState(from)
  const [customTo, setCustomTo] = useState(to)

  const presets = [
    ...(allowAll ? [{ label: 'All time', from: '', to: '' }] : []),
    { label: 'Today', ...lastDays(1) },
    { label: 'Yesterday', from: daysAgo(1), to: daysAgo(1) },
    { label: '7 days', ...lastDays(7) },
    { label: '30 days', ...lastDays(30) },
    { label: '90 days', ...lastDays(90) },
  ]

  function apply(f: string, t: string) {
    const params = new URLSearchParams(searchParams.toString())
    params.delete('page')
    if (f && t) { params.set('from', f); params.set('to', t) } else { params.delete('from'); params.delete('to') }
    setCustomFrom(f)
    setCustomTo(t)
    router.push(`?${params.toString()}`)
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {presets.map((p) => {
        const active = from === p.from && to === p.to
        return (
          <button
            key={p.label}
            onClick={() => apply(p.from, p.to)}
            aria-pressed={active}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              active ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A]'
            }`}
          >
            {p.label}
          </button>
        )
      })}
      <form
        className="flex flex-wrap items-center gap-1.5"
        onSubmit={(e) => { e.preventDefault(); apply(customFrom, customTo) }}
      >
        <input type="date" aria-label="From" required value={customFrom} max={customTo || daysAgo(0)} onChange={(e) => setCustomFrom(e.target.value)} className={INPUT} />
        <span className="text-xs text-[#64748B]">–</span>
        <input type="date" aria-label="To" required value={customTo} min={customFrom} max={daysAgo(0)} onChange={(e) => setCustomTo(e.target.value)} className={INPUT} />
        <button className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#4F46E5] text-white hover:bg-[#4338CA] transition-colors">Apply</button>
      </form>
    </div>
  )
}
