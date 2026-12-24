interface TraitScaleProps {
  score: number
  /** Age-group average, drawn as a vertical mark. */
  avg?: number | null
  /** Average of the family's other children, drawn as an open ring. */
  siblingAvg?: number | null
}

// Answers run from 1 to 5, so the scale does too. Inset so a dot at either end stays inside.
const pos = (v: number) => `${4 + ((Math.min(5, Math.max(1, v)) - 1) / 4) * 92}%`

/** One trait on a 1–5 scale. Always runs low to high from left to right. */
export default function TraitScale({ score, avg, siblingAvg }: TraitScaleProps) {
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="relative h-4 flex items-center"
      style={{ printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' }}
    >
      <div className="absolute inset-x-0 h-1.5 rounded-full bg-indigo-100" />
      <div className="absolute left-0 h-1.5 rounded-full bg-indigo-300" style={{ width: pos(score) }} />
      {avg != null && (
        <span className="absolute h-5 w-0.5 -translate-x-1/2 rounded-full bg-gray-500" style={{ left: pos(avg) }} />
      )}
      <span className="absolute w-3.5 h-3.5 -translate-x-1/2 rounded-full bg-indigo-600 ring-2 ring-white" style={{ left: pos(score) }} />
      {siblingAvg != null && (
        <span className="absolute w-2.5 h-2.5 -translate-x-1/2 rounded-full border-2 border-teal-600 bg-white" style={{ left: pos(siblingAvg) }} />
      )}
    </div>
  )
}
