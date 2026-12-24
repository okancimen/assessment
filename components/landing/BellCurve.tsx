// Server component: all maths run at render time, no client JavaScript.
import { SUBJECTS, type Subject } from '@/types'
import { bandIndex } from '@/lib/assessment-i18n/format'
import { getAssessmentStrings } from '@/lib/assessment-i18n'
import { BELL_CURVE_STRINGS } from '@/lib/bell-curve-i18n'

interface BellCurveProps {
  locale?: keyof typeof BELL_CURVE_STRINGS
  scores?: Partial<Record<Subject, number>>
  overallScore?: number
  /** Dark card, for the home pages. */
  dark?: boolean
}

export const SAMPLE_SCORES: Record<Subject, number> = {
  english: 103, mathematics: 119, verbal_reasoning: 113, nonverbal_reasoning: 91,
}
export const SAMPLE_OVERALL = 107

const MEAN = 100, SD = 15
// Scores are clamped to 70–130, so this leaves a short tail on each side.
const X_MIN = 65, X_MAX = 135
const PLOT_H = 190
const CURVE_H = 142
export const MARKER = 20

// The same cut-offs as bandIndex(); the outer bands are open-ended.
const BOUNDS = [85, 95, 110, 120]
export const EDGES = [X_MIN, ...BOUNDS, X_MAX]
export const BAND_OPACITY = [0.1, 0.18, 0.28, 0.42, 0.6]

function pdf(x: number) {
  return Math.exp(-0.5 * ((x - MEAN) / SD) ** 2)
}

function percentile(score: number) {
  const z = (score - MEAN) / SD
  const t = 1 / (1 + 0.2316419 * Math.abs(z))
  const poly =
    t * (0.319381530 +
    t * (-0.356563782 +
    t * (1.781477937 +
    t * (-1.821255978 +
    t * 1.330274429))))
  const upper = 1 - (Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI)) * poly
  const p = z >= 0 ? upper : 1 - upper
  return Math.round(Math.max(1, Math.min(99, p * 100)))
}

export const left = (x: number) => ((x - X_MIN) / (X_MAX - X_MIN)) * 100
const curveY = (x: number) => PLOT_H - pdf(x) * CURVE_H

function curvePoints(from: number, to: number) {
  const steps = Math.ceil((to - from) * 2)
  return Array.from({ length: steps + 1 }, (_, i) => {
    const x = from + ((to - from) * i) / steps
    return `${(left(x) * 10).toFixed(2)},${curveY(x).toFixed(2)}`
  })
}

const CURVE_LINE = `M ${curvePoints(X_MIN, X_MAX).join(' L ')}`
const BAND_AREAS = BAND_OPACITY.map((_, i) => {
  const [from, to] = [EDGES[i], EDGES[i + 1]]
  return `M ${left(from) * 10},${PLOT_H} L ${curvePoints(from, to).join(' L ')} L ${left(to) * 10},${PLOT_H} Z`
})

// Markers sit on the curve. Ones that would cover each other are stacked at their own
// score: downwards under the peak, upwards near the tails where there is no room below.
// Distances assume the narrowest plot (about 240px).
function placeMarkers(scores: number[]): number[] {
  const placed: { x: number; y: number }[] = []
  return scores.map((score) => {
    const x = left(score) * 2.4
    const step = pdf(score) > 0.6 ? 1 : -1
    let y = curveY(score)
    while (placed.some((p) => Math.hypot(p.x - x, p.y - y) < MARKER + 2)) y += step
    placed.push({ x, y })
    return y
  })
}

export default function BellCurve({ locale = 'en', scores, overallScore, dark = false }: BellCurveProps) {
  const s = BELL_CURVE_STRINGS[locale]
  const t = getAssessmentStrings(locale)
  const isSample = scores === undefined
  const values = scores ?? SAMPLE_SCORES
  const overall = isSample ? SAMPLE_OVERALL : overallScore

  const items = SUBJECTS.flatMap((subject) => {
    const score = values[subject]
    return score ? [{ subject, score }] : []
  })
  const ys = placeMarkers(items.map((i) => i.score))

  const c = dark
    ? { card: 'bg-[#1d1d1f] border-[#424245]', title: 'text-white', muted: 'text-[#a1a1a7]', rule: 'border-[#424245]',
        accent: '#818cf8', marker: 'bg-[#a5b4fc] text-[#1d1d1f] ring-[#1d1d1f]', pill: 'bg-white text-[#1d1d1f]', line: 'border-white/50' }
    : { card: 'bg-white border-gray-100', title: 'text-gray-900', muted: 'text-gray-500', rule: 'border-gray-100',
        accent: '#4f46e5', marker: 'bg-indigo-600 text-white ring-white', pill: 'bg-gray-900 text-white', line: 'border-gray-400' }

  return (
    <figure
      data-bell-curve
      className={`rounded-3xl border p-5 @container break-inside-avoid ${c.card}`}
      style={{ printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' }}
    >
      <figcaption className="flex items-baseline justify-between gap-3 mb-4">
        <span className={`text-base font-semibold ${c.title}`}>{s.title}</span>
        {isSample && <span className={`text-xs ${c.muted}`}>{s.sample}</span>}
      </figcaption>

      <div className="grid gap-6 @2xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] @2xl:items-center @2xl:gap-8">
        {/* The scale always runs low to high from left to right, in Arabic too.
            Everything shown here is also in the list, so screen readers skip it. */}
        <div dir="ltr" aria-hidden="true">
          <div className="relative" style={{ height: PLOT_H }}>
            <svg viewBox={`0 0 1000 ${PLOT_H}`} preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
              {BAND_AREAS.map((d, i) => (
                <path key={d} d={d} fill={c.accent} fillOpacity={BAND_OPACITY[i] * 0.6} />
              ))}
              <path d={CURVE_LINE} fill="none" stroke={c.accent} strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>

            {overall !== undefined && (
              <>
                <div className={`absolute top-6 bottom-0 border-l border-dashed ${c.line}`} style={{ left: `${left(overall)}%` }} />
                <span
                  dir={t.dir}
                  className={`absolute top-0 rounded-full px-2.5 py-1 text-xs leading-none font-semibold whitespace-nowrap ${c.pill}`}
                  style={{ left: `${left(overall)}%`, transform: `translateX(-${left(overall)}%)` }}
                >
                  {s.overall} {overall}
                </span>
              </>
            )}

            {items.map(({ subject, score }, i) => (
              <span
                key={subject}
                title={`${t.subjectsShort[subject]}: ${s.percentile(percentile(score))}`}
                className={`absolute flex items-center justify-center rounded-full ring-2 text-[11px] font-bold ${c.marker}`}
                style={{ width: MARKER, height: MARKER, left: `${left(score)}%`, top: ys[i], transform: 'translate(-50%, -50%)' }}
              >
                {i + 1}
              </span>
            ))}
          </div>

          <div className="flex gap-0.5 mt-1">
            {BAND_OPACITY.map((opacity, i) => (
              <div key={opacity} className="h-1.5 rounded-full" style={{ width: `${left(EDGES[i + 1]) - left(EDGES[i])}%`, background: c.accent, opacity }} />
            ))}
          </div>
          <div className={`relative h-4 mt-1 text-[10px] tabular-nums ${c.muted}`}>
            {BOUNDS.map((v) => (
              <span key={v} className="absolute -translate-x-1/2" style={{ left: `${left(v)}%` }}>{v}</span>
            ))}
          </div>
          <div className="flex">
            {s.bands.map((name, i) => (
              <span key={name} dir={t.dir} className={`text-[9px] @sm:text-[10px] leading-tight text-center ${c.muted}`}
                style={{ width: `${left(EDGES[i + 1]) - left(EDGES[i])}%` }}>
                {name}
              </span>
            ))}
          </div>
        </div>

        <ol>
          {items.map(({ subject, score }, i) => (
            <li key={subject} className={`flex items-center gap-2.5 py-2.5 ${i > 0 ? `border-t ${c.rule}` : ''}`}>
              <span aria-hidden="true" className={`flex shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${c.marker}`}
                style={{ width: MARKER, height: MARKER }}>
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block text-sm font-semibold ${c.title}`}>{t.subjectsShort[subject]}</span>
                <span className={`block text-xs ${c.muted}`}>{t.bands[bandIndex(score)]}</span>
              </span>
              <span className={`text-[13px] font-medium text-end ${c.title}`}>{s.percentile(percentile(score))}</span>
            </li>
          ))}
        </ol>
      </div>

      <p className={`mt-4 text-xs leading-relaxed ${c.muted}`}>{s.note}</p>
    </figure>
  )
}
