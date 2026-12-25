import type { ReactNode } from 'react'
import { STAGE_LABELS, STAGE_STYLES, type Stage } from '@/lib/admin-review'
import { ASSESSMENT_TYPE_LABELS, ASSESSMENT_TYPE_STYLES } from '@/lib/admin-format'

export function AdminMain({ children }: { children: ReactNode }) {
  return <main className="px-4 sm:px-8 py-6 sm:py-10 space-y-6 max-w-[1400px]">{children}</main>
}

export function PageHeader({ title, subtitle, children }: { title: string; subtitle?: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
      <div>
        <h1 className="text-xl font-semibold text-[#0F172A]">{title}</h1>
        {subtitle && <p className="text-sm mt-0.5 text-[#64748B]">{subtitle}</p>}
      </div>
      {children}
    </div>
  )
}

export function Card({ title, subtitle, action, padded = true, children }: {
  title?: string; subtitle?: ReactNode; action?: ReactNode; padded?: boolean; children: ReactNode
}) {
  return (
    <section className="bg-white rounded-xl border border-[#E2E6EF] overflow-hidden">
      {title && (
        <div className="px-4 sm:px-6 py-4 border-b border-[#E2E6EF] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-[#0F172A]">{title}</h2>
            {subtitle && <p className="text-xs mt-0.5 text-[#64748B]">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      <div className={padded ? 'p-4 sm:p-6' : ''}>{children}</div>
    </section>
  )
}

export function Stats({ items }: { items: { label: string; value: number | string; hint?: string }[] }) {
  return (
    <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#E2E6EF] rounded-xl border border-[#E2E6EF] overflow-hidden">
      {items.map(({ label, value, hint }) => (
        <div key={label} className="bg-white px-4 sm:px-6 py-4 sm:py-5 flex flex-col-reverse justify-end">
          <dt className="text-xs mt-2 font-medium text-[#64748B]">
            {label}{hint && <span className="block font-normal mt-0.5">{hint}</span>}
          </dt>
          <dd className="text-3xl sm:text-[40px] font-extrabold tabular-nums leading-none tracking-tight text-[#0F172A]">
            {typeof value === 'number' ? value.toLocaleString('en-GB') : value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function TypeBadge({ type }: { type: string }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap ${ASSESSMENT_TYPE_STYLES[type] ?? ASSESSMENT_TYPE_STYLES.academic}`}>
      {ASSESSMENT_TYPE_LABELS[type] ?? type}
    </span>
  )
}

const STATUS: Record<string, [string, string]> = {
  completed: ['Completed', 'bg-emerald-100 text-emerald-700'],
  in_progress: ['In progress', 'bg-amber-100 text-amber-700'],
  pending: ['Pending', 'bg-slate-100 text-slate-600'],
}

export function StatusBadge({ status }: { status: string }) {
  const [label, style] = STATUS[status] ?? STATUS.pending
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${style}`}>{label}</span>
}

export function StageBadge({ stage }: { stage: Stage }) {
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${STAGE_STYLES[stage]}`}>{STAGE_LABELS[stage]}</span>
}

export function ProgressBar({ pct, status }: { pct: number; status: string }) {
  const color = status === 'completed' ? '#22C55E' : status === 'in_progress' ? '#F59E0B' : '#CBD5E1'
  return (
    <div className="flex items-center gap-2 min-w-[90px]">
      <div className="flex-1 h-1.5 rounded-full overflow-hidden bg-[#F1F5F9]">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
      <span className="text-xs font-medium tabular-nums text-[#64748B]">{pct}%</span>
    </div>
  )
}

export const TH = 'relative text-left px-4 sm:px-5 py-3 text-xs font-medium text-[#64748B] whitespace-nowrap'
export const TD = 'px-4 sm:px-5 py-3.5 text-xs text-[#475569]'
export const FIELD = 'border border-[#CBD5E1] rounded-lg px-3 py-2 text-sm bg-white text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]'
export const BUTTON = 'px-4 py-2 rounded-lg text-sm font-semibold bg-[#4F46E5] text-white hover:bg-[#4338CA] disabled:opacity-60 transition-colors'
export const BUTTON_PLAIN = 'px-4 py-2 rounded-lg text-sm font-semibold border border-[#CBD5E1] text-[#334155] bg-white hover:bg-[#F8FAFC] disabled:opacity-60 transition-colors'
