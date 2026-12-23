'use client'

import { useState } from 'react'
import {
  MAP_NORMS,
  MAP_SEASONS,
  SEASON_LABEL,
  SUBJECT_LABEL,
  describePercentile,
  gradeLabel,
  ordinal,
  percentileOf,
  type MapSeason,
  type MapSubject,
} from '@/lib/nwea-rit-data'

const SUBJECTS: MapSubject[] = ['math', 'reading']
const FIELD =
  'mt-1.5 w-full rounded-xl border border-[#d2d2d7] bg-white px-4 py-3 text-sm text-[#1d1d1f] focus:outline-none focus:border-[#4F46E5]'

/** One score in, its percentile in every grade out: answers "is 226 a good MAP score?". */
export default function MapScoreByGrade() {
  const [rit, setRit] = useState('226')
  const [season, setSeason] = useState<MapSeason>('fall')

  const score = Number.parseInt(rit, 10)
  const valid = Number.isFinite(score) && score >= 100 && score <= 320

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-semibold text-[#1d1d1f]">MAP score (RIT)</span>
          <input type="number" inputMode="numeric" value={rit} onChange={(e) => setRit(e.target.value)} className={FIELD} />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-[#1d1d1f]">Test season</span>
          <select value={season} onChange={(e) => setSeason(e.target.value as MapSeason)} className={FIELD}>
            {MAP_SEASONS.map((s) => (
              <option key={s} value={s}>{SEASON_LABEL[s]}</option>
            ))}
          </select>
        </label>
      </div>

      {valid ? (
        <div className="overflow-x-auto rounded-xl border border-[#d2d2d7]">
          <table className="w-full text-sm">
            <caption className="text-left px-3 py-2 text-xs text-[#6e6e73]">
              National percentile of a {score} on the NWEA MAP, {SEASON_LABEL[season]} test
            </caption>
            <thead className="bg-[#f5f5f7]">
              <tr>
                <th scope="col" className="text-left p-3 font-semibold text-[#1d1d1f]">Grade</th>
                {SUBJECTS.map((s) => (
                  <th key={s} scope="col" className="text-center p-3 font-semibold text-[#1d1d1f]">{SUBJECT_LABEL[s]}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0f0f2]">
              {MAP_NORMS.math.map(({ grade }) => (
                <tr key={grade}>
                  <th scope="row" className="p-3 text-left font-medium text-[#1d1d1f]">{gradeLabel(grade)}</th>
                  {SUBJECTS.map((s) => {
                    const p = percentileOf(s, grade, score, season)
                    return (
                      <td key={s} className={`p-3 text-center font-semibold tabular-nums ${describePercentile(p).color}`}>{ordinal(p)}</td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-sm text-[#6e6e73]">Enter a score between 100 and 320.</p>
      )}
    </div>
  )
}
