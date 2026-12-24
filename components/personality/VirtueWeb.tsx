import { virtueAverages } from '@/lib/personality-virtues'

interface VirtueWebProps {
  scores: Record<string, number>
  avg?: Record<string, number> | null
  virtueNames: Record<string, string>
  label: string
}

const W = 320, H = 268, CX = W / 2, CY = 132, R = 82

/** Spider web with one point per virtue. Younger children are not asked about every virtue, so it can have five. */
export default function VirtueWeb({ scores, avg, virtueNames, label }: VirtueWebProps) {
  const points = virtueAverages(scores)
  const peer = avg ? virtueAverages(avg) : null
  const at = (i: number, value: number) => {
    const angle = ((-90 + (i * 360) / points.length) * Math.PI) / 180
    const r = ((value - 1) / 4) * R
    return [CX + r * Math.cos(angle), CY + r * Math.sin(angle)] as const
  }
  const path = (values: number[]) => values.map((v, i) => at(i, v).map((n) => n.toFixed(1)).join(',')).join(' ')
  const peerValues = points.map((p) => peer?.find((q) => q.virtue === p.virtue)?.value)
  const hasPeer = peerValues.every((v): v is number => v != null)

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-[340px] mx-auto"
      role="img"
      aria-label={`${label}: ${points.map((p) => `${virtueNames[p.virtue] ?? p.virtue} ${p.value.toFixed(1)}`).join(', ')}`}
      style={{ printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' }}
    >
      {[5, 4, 3, 2].map((v) => (
        <polygon key={v} points={path(points.map(() => v))} fill={v % 2 ? '#eef2ff' : '#ffffff'} stroke="#e0e7ff" strokeWidth="1" strokeLinejoin="round" />
      ))}
      {points.map((p, i) => {
        const [x, y] = at(i, 5)
        return <line key={p.virtue} x1={CX} y1={CY} x2={x} y2={y} stroke="#e0e7ff" strokeWidth="1" />
      })}
      <polygon points={path(points.map((p) => p.value))} fill="#4f46e5" fillOpacity="0.18" stroke="#4f46e5" strokeWidth="2" strokeLinejoin="round" />
      {hasPeer && (
        <polygon points={path(peerValues as number[])} fill="none" stroke="#6b7280" strokeWidth="1.5" strokeDasharray="4 3" strokeLinejoin="round" />
      )}
      {points.map((p, i) => {
        const [x, y] = at(i, p.value)
        return <circle key={p.virtue} cx={x} cy={y} r="4.5" fill="#4f46e5" stroke="#ffffff" strokeWidth="2" />
      })}
      {points.map((p, i) => {
        const angle = ((-90 + (i * 360) / points.length) * Math.PI) / 180
        const cos = Math.cos(angle), sin = Math.sin(angle)
        // Top and lower labels are centred on their point; the ones at the sides run outwards.
        const centred = Math.abs(cos) < 0.3 || sin > 0.7
        const x = CX + (R + 10) * cos
        const y = CY + (R + 10) * sin + (centred ? (sin < 0 ? -18 : 10) : 0)
        const anchor = centred ? 'middle' : cos > 0 ? 'start' : 'end'
        return (
          <text key={p.virtue} direction="ltr" x={x} y={y} textAnchor={anchor} fontSize="11.5" fill="#6b7280">
            <tspan x={x}>{virtueNames[p.virtue] ?? p.virtue}</tspan>
            <tspan x={x} dy="14" fontWeight="700" fill="#111827">{p.value.toFixed(1)}</tspan>
          </text>
        )
      })}
    </svg>
  )
}
