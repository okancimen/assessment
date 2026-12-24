import { BAND_OPACITY, EDGES, MARKER, left } from './BellCurve'

interface ScoreRowProps {
  /** Same number as the subject's marker on the bell curve. */
  n: number
  label: string
  score: number
  dark?: boolean
}

/** One subject on the bell curve's own scale: shaded bands with a numbered marker. */
export default function ScoreRow({ n, label, score, dark = false }: ScoreRowProps) {
  const accent = dark ? '#818cf8' : '#4f46e5'
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className={`text-sm font-medium ${dark ? 'text-[#d1d1d6]' : 'text-gray-700'}`}>{label}</span>
        <span className={`text-sm font-bold tabular-nums ${dark ? 'text-white' : 'text-gray-900'}`}>{score}</span>
      </div>
      {/* Low to high always runs left to right, as on the curve. */}
      <div dir="ltr" aria-hidden="true" className="relative flex items-center gap-0.5" style={{ height: MARKER + 4 }}>
        {BAND_OPACITY.map((opacity, i) => (
          <div key={opacity} className="h-1.5 rounded-full" style={{ width: `${left(EDGES[i + 1]) - left(EDGES[i])}%`, background: accent, opacity }} />
        ))}
        <span
          className={`absolute top-1/2 flex items-center justify-center rounded-full ring-2 text-[11px] font-bold ${dark ? 'bg-[#a5b4fc] text-[#1d1d1f] ring-[#1d1d1f]' : 'bg-indigo-600 text-white ring-white'}`}
          style={{ width: MARKER, height: MARKER, left: `${left(score)}%`, transform: 'translate(-50%, -50%)' }}
        >
          {n}
        </span>
      </div>
    </div>
  )
}
