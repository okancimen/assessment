'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  MAP_NORMS,
  MAP_SEASONS,
  MAP_SUBJECTS,
  SEASON_LABEL,
  SUBJECT_LABEL,
  describePercentile,
  gradeLabel,
  ordinal,
  percentileOf,
  ritAt,
  type MapPercentile,
  type MapSeason,
  type MapSubject,
} from '@/lib/nwea-rit-data'
import { trackEvent } from '@/lib/analytics'

const REFERENCE_PERCENTILES: MapPercentile[] = [50, 75, 90, 95, 99]
const FIELD =
  'mt-1.5 w-full rounded-xl border border-[#d2d2d7] bg-white px-4 py-3 text-sm text-[#1d1d1f] focus:outline-none focus:border-[#4F46E5]'

export default function MapPercentileCalculator() {
  const [subject, setSubject] = useState<MapSubject>('math')
  const [season, setSeason] = useState<MapSeason>('fall')
  const [selectedGrade, setGrade] = useState('5')
  const [rit, setRit] = useState('')

  // Language Usage has no K or Grade 1 / 12 norms
  const grades = MAP_NORMS[subject].map((r) => r.grade)
  const grade = grades.includes(selectedGrade) ? selectedGrade : grades[0]

  const ritNum = Number.parseInt(rit, 10)
  const valid = Number.isFinite(ritNum) && ritNum >= 100 && ritNum <= 320
  const percentile = valid ? percentileOf(subject, grade, ritNum, season) : null
  const band = percentile === null ? null : describePercentile(percentile)

  return (
    <div className="bg-white rounded-3xl border border-[#d2d2d7] p-6 sm:p-8 space-y-6">
      <div className="flex gap-2 p-1 bg-[#f5f5f7] rounded-xl w-fit" role="group" aria-label="Subject">
        {MAP_SUBJECTS.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={subject === s}
            onClick={() => setSubject(s)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              subject === s ? 'bg-white text-[#4F46E5] shadow-sm' : 'text-[#6e6e73] hover:text-[#1d1d1f]'
            }`}
          >
            {s === 'language' ? 'Language' : SUBJECT_LABEL[s]}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <label className="block">
          <span className="text-sm font-semibold text-[#1d1d1f]">Grade</span>
          <select value={grade} onChange={(e) => setGrade(e.target.value)} className={FIELD}>
            {grades.map((g) => (
              <option key={g} value={g}>{gradeLabel(g)}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-[#1d1d1f]">Test season</span>
          <select value={season} onChange={(e) => setSeason(e.target.value as MapSeason)} className={FIELD}>
            {MAP_SEASONS.map((s) => (
              <option key={s} value={s}>{SEASON_LABEL[s]}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-[#1d1d1f]">RIT score</span>
          <input
            type="number"
            inputMode="numeric"
            value={rit}
            onChange={(e) => setRit(e.target.value)}
            placeholder="e.g. 215"
            className={FIELD}
          />
        </label>
      </div>

      <div aria-live="polite">
        {percentile !== null && band ? (
          <div className="rounded-2xl bg-[#f5f5f7] border border-[#d2d2d7] p-5">
            <p className="text-xs text-[#6e6e73] mb-1">
              A RIT of <strong className="text-[#1d1d1f]">{ritNum}</strong> in {gradeLabel(grade)} ({SEASON_LABEL[season]}, {SUBJECT_LABEL[subject]}) is at the
            </p>
            <p className={`text-xl font-bold ${band.color}`}>{ordinal(percentile)} percentile</p>
            <p className="text-sm text-[#3d3d3f] mt-1.5 leading-relaxed">{band.verdict}</p>
          </div>
        ) : (
          <p className="text-sm text-[#6e6e73]">Enter a RIT score between 100 and 320 to see its percentile.</p>
        )}
      </div>

      <div>
        <p className="text-xs font-semibold text-[#6e6e73] uppercase tracking-wider mb-2">
          {gradeLabel(grade)} benchmarks · {SEASON_LABEL[season]} · {SUBJECT_LABEL[subject]}
        </p>
        <div className="grid grid-cols-5 gap-2 text-center">
          {REFERENCE_PERCENTILES.map((p) => {
            const cutoff = ritAt(subject, grade, p, season)
            return (
              <div
                key={p}
                className={`rounded-xl py-2 border transition-colors ${
                  valid && ritNum >= cutoff ? 'bg-[#eef2ff] border-[#c7d2fe]' : 'bg-[#f5f5f7] border-[#d2d2d7]'
                }`}
              >
                <div className="text-[10px] text-[#6e6e73]">{p}th</div>
                <div className="text-sm font-bold text-[#1d1d1f] tabular-nums">{cutoff}</div>
              </div>
            )
          })}
        </div>
        {valid && <p className="text-[11px] text-[#6e6e73] mt-2">Highlighted columns are the percentiles this score meets or exceeds.</p>}
      </div>

      {band?.giftedRange && (
        <div className="rounded-2xl bg-[#f0fdf4] border border-[#bbf7d0] p-4">
          <p className="text-sm font-semibold text-emerald-800 mb-1">Gifted screening range</p>
          <p className="text-sm text-emerald-700 leading-relaxed">
            Many US districts begin gifted screening at the 90th or 95th percentile on MAP Growth. MAP is usually one
            input alongside a cognitive test (CogAT, NNAT) and teacher observations. Criteria vary by district.
          </p>
        </div>
      )}

      {band && (
        <div className="rounded-2xl bg-indigo-600 p-5 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div>
            <p className="text-white font-bold text-sm mb-0.5">Now find out what your child actually needs to work on</p>
            <p className="text-indigo-200 text-xs leading-relaxed">Free adaptive assessment · English, Maths, Verbal &amp; Non-Verbal Reasoning</p>
          </div>
          <Link
            href="/academic-assessment"
            onClick={() => trackEvent('cta_click', { label: 'map_calculator_result' })}
            className="shrink-0 bg-white text-indigo-600 font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-indigo-50 transition-colors whitespace-nowrap"
          >
            Start free assessment →
          </Link>
        </div>
      )}

      <p className="text-[11px] text-[#6e6e73] leading-relaxed">
        Based on the NWEA 2025 MAP Growth norms, which assume testing in instructional week 4 (fall), 20 (winter) or
        32 (spring). A school report may differ by a few percentile points if testing took place in another week.
        This tool is for guidance, not placement decisions.
      </p>
    </div>
  )
}
