import {
  MAP_GROWTH,
  MAP_NORMS,
  MAP_NORMS_SOURCE,
  MAP_SEASONS,
  SEASON_LABEL,
  SUBJECT_LABEL,
  gradeLabel,
  percentileOf,
  ritAt,
  type MapPercentile,
  type MapSeason,
  type MapSubject,
} from '@/lib/nwea-rit-data'

const PERCENTILE_STYLE: Record<MapPercentile, string> = {
  25: 'text-gray-500',
  50: 'text-gray-900 font-bold',
  75: 'text-indigo-600 font-medium',
  90: 'text-purple-600 font-medium',
  95: 'text-emerald-700 font-medium',
  99: 'text-emerald-700 font-medium',
}

export function MapNormsSource({ className = 'text-xs text-gray-500 mt-1 mb-6' }: { className?: string }) {
  return (
    <p className={className}>
      Source:{' '}
      <a href={MAP_NORMS_SOURCE.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
        {MAP_NORMS_SOURCE.name}
      </a>{' '}
      (student achievement), the current national norms.
    </p>
  )
}

/** RIT score at each percentile, by grade, for one subject and test season. */
export function MapNormsTable({
  subject,
  season = 'fall',
  grades,
  percentiles = [25, 50, 75, 90, 95],
}: {
  subject: MapSubject
  season?: MapSeason
  grades?: string[]
  percentiles?: MapPercentile[]
}) {
  const rows = MAP_NORMS[subject].filter((r) => !grades || grades.includes(r.grade))
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-100 mb-3">
      <table className="w-full text-sm">
        <caption className="sr-only">
          {`NWEA MAP ${SUBJECT_LABEL[subject]} RIT scores by grade and percentile, ${SEASON_LABEL[season]}`}
        </caption>
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="text-left p-3 font-semibold text-gray-700">Grade ({season})</th>
            {percentiles.map((p) => (
              <th key={p} scope="col" className={`text-center p-3 font-semibold ${PERCENTILE_STYLE[p]}`}>
                {p}th{p === 50 && <span className="block font-normal text-xs text-gray-500">average</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {rows.map((r) => (
            <tr key={r.grade} className="hover:bg-gray-50/50">
              <th scope="row" className="p-3 text-left font-semibold text-gray-900 whitespace-nowrap">{gradeLabel(r.grade)}</th>
              {percentiles.map((p) => (
                <td key={p} className={`p-3 text-center tabular-nums ${PERCENTILE_STYLE[p]}`}>{ritAt(subject, r.grade, p, season)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Fall, winter and spring tables for one subject, each under its own h3. */
export function MapNormsBySeason({
  subject,
  grades,
  percentiles,
}: {
  subject: MapSubject
  grades?: string[]
  percentiles?: MapPercentile[]
}) {
  return (
    <>
      {MAP_SEASONS.map((season) => (
        <div key={season} className="mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-3">
            {SEASON_LABEL[season]} MAP {SUBJECT_LABEL[subject]} scores by grade
          </h3>
          <MapNormsTable subject={subject} season={season} grades={grades} percentiles={percentiles} />
        </div>
      ))}
      <MapNormsSource />
    </>
  )
}

/** Average RIT in each season and the expected gain between them. */
export function MapGrowthTable({ subject, grades }: { subject: MapSubject; grades?: string[] }) {
  const rows = MAP_GROWTH[subject].filter((r) => !grades || grades.includes(r.grade))
  const gain = (n: number) => `${n > 0 ? '+' : ''}${n.toFixed(1)}`
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-100 mb-3">
      <table className="w-full text-sm">
        <caption className="sr-only">{`Expected NWEA MAP ${SUBJECT_LABEL[subject]} growth by grade`}</caption>
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="text-left p-3 font-semibold text-gray-700">Grade</th>
            <th scope="col" className="text-center p-3 font-semibold text-gray-600">Fall avg</th>
            <th scope="col" className="text-center p-3 font-semibold text-gray-600">Winter avg</th>
            <th scope="col" className="text-center p-3 font-semibold text-gray-600">Spring avg</th>
            <th scope="col" className="text-center p-3 font-semibold text-gray-600">Fall to winter</th>
            <th scope="col" className="text-center p-3 font-semibold text-gray-600">Winter to spring</th>
            <th scope="col" className="text-center p-3 font-semibold text-indigo-700">Fall to spring</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {rows.map((r) => (
            <tr key={r.grade} className="hover:bg-gray-50/50">
              <th scope="row" className="p-3 text-left font-semibold text-gray-900 whitespace-nowrap">{gradeLabel(r.grade)}</th>
              {MAP_SEASONS.map((s) => (
                <td key={s} className="p-3 text-center text-gray-600 tabular-nums">{ritAt(subject, r.grade, 50, s)}</td>
              ))}
              <td className="p-3 text-center text-gray-600 tabular-nums">{gain(r.fallToWinter)}</td>
              <td className="p-3 text-center text-gray-600 tabular-nums">{gain(r.winterToSpring)}</td>
              <td className="p-3 text-center text-indigo-600 font-bold tabular-nums">{gain(r.fallToSpring)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** National percentile of each listed score in each grade. */
export function MapScoreTable({
  subject,
  scores,
  grades,
  season = 'fall',
}: {
  subject: MapSubject
  scores: number[]
  grades: string[]
  season?: MapSeason
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-100 mb-3">
      <table className="w-full text-sm">
        <caption className="sr-only">
          {`National percentile of common NWEA MAP ${SUBJECT_LABEL[subject]} scores by grade, ${SEASON_LABEL[season]}`}
        </caption>
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="text-left p-2.5 font-semibold text-gray-700">{SUBJECT_LABEL[subject]} RIT</th>
            {grades.map((g) => (
              <th key={g} scope="col" className="text-center p-2.5 font-semibold text-gray-700 whitespace-nowrap">Gr {g}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {scores.map((score) => (
            <tr key={score}>
              <th scope="row" className="p-2.5 text-left font-bold text-gray-900 tabular-nums">{score}</th>
              {grades.map((g) => {
                const p = percentileOf(subject, g, score, season)
                const style = p >= 90 ? 'text-purple-600 font-medium' : p >= 75 ? 'text-indigo-600 font-medium' : p >= 25 ? 'text-gray-700' : 'text-gray-500'
                return <td key={g} className={`p-2.5 text-center tabular-nums ${style}`}>{p}</td>
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
