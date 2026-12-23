interface FunnelStep {
  label: string
  count: number
  color?: string
}

/** Every percentage is a share of the first step. */
export default function FunnelChart({ steps, unit = 'of total' }: { steps: FunnelStep[]; unit?: string }) {
  const first = steps[0]?.count ?? 0
  return (
    <ul className="space-y-3">
      {steps.map((step, i) => {
        const share = first > 0 ? Math.round((step.count / first) * 100) : 0
        return (
          <li key={step.label}>
            <div className="flex items-center justify-between gap-2 mb-1.5 text-xs text-[#0F172A]">
              <span className="font-medium">{step.label}</span>
              <span className="flex items-center gap-2 whitespace-nowrap">
                {i > 0 && first > 0 && <span className="text-[11px] text-[#64748B]">{share}% {unit}</span>}
                <span className="font-bold min-w-[2rem] text-right tabular-nums">{step.count.toLocaleString('en-GB')}</span>
              </span>
            </div>
            <div className="h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${Math.min(100, share)}%`, backgroundColor: step.color ?? '#4F46E5' }} />
            </div>
          </li>
        )
      })}
    </ul>
  )
}
