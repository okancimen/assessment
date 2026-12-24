import ScoreRow from './ScoreRow'

interface ScoreHeaderProps {
  eyebrow?: string
  heading: string
  as?: 'h1' | 'h2'
  subline: string
  overallLabel: string
  overallScore: number
  band: string
  note?: string
  /** In the same order as the bell curve, so the numbers match. */
  rows: { label: string; score: number }[]
}

/** Top card of a report: overall score and one row per subject. Used by the sample and the real report. */
export default function ScoreHeader({ eyebrow, heading, as: Heading = 'h2', subline, overallLabel, overallScore, band, note, rows }: ScoreHeaderProps) {
  return (
    <div
      data-sample-card
      className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-8 break-inside-avoid"
      style={{ printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' }}
    >
      <div className="flex items-start justify-between flex-wrap gap-6">
        <div className="min-w-0">
          {eyebrow && <p className="text-xs text-gray-500 mb-2">{eyebrow}</p>}
          <Heading className="text-3xl font-bold text-gray-900 tracking-tight break-words">{heading}</Heading>
          <p className="text-gray-500 text-sm mt-1.5">{subline}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">{overallLabel}</p>
          <div className="flex items-center gap-3">
            <span className="text-5xl leading-none font-bold tracking-tight text-gray-900 tabular-nums">{overallScore}</span>
            <div>
              <div className="text-sm font-semibold text-gray-900">{band}</div>
              {note && <div className="text-xs text-gray-500">{note}</div>}
            </div>
          </div>
        </div>
      </div>
      {rows.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 mt-8">
          {rows.map((row, i) => (
            <ScoreRow key={row.label} n={i + 1} label={row.label} score={row.score} />
          ))}
        </div>
      )}
    </div>
  )
}
