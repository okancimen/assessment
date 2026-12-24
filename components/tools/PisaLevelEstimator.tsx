'use client'

import { useState } from 'react'
import Link from 'next/link'
import { classifyPisa, PISA_LEVELS, COUNTRY_AVERAGES } from '@/lib/pisa-data'
import { trackEvent } from '@/lib/analytics'

type Subject = 'reading' | 'maths' | 'science'

const SUBJECT_LABELS: Record<Subject, string> = {
  reading: 'Reading',
  maths: 'Mathematics',
  science: 'Science',
}

export default function PisaLevelEstimator() {
  const [subject, setSubject] = useState<Subject>('reading')
  const [score, setScore] = useState('')

  const scoreNum = Number.parseInt(score, 10)
  const valid = Number.isFinite(scoreNum) && scoreNum >= 100 && scoreNum <= 850
  const level = valid ? classifyPisa(scoreNum) : null

  const oecdAvg = COUNTRY_AVERAGES.find((c) => c.country === 'OECD Average')!
  const aboveOecd = valid ? scoreNum > oecdAvg.avg : false

  return (
    <div className="bg-white rounded-3xl border border-[#d2d2d7] p-6 sm:p-8 space-y-6">
      {/* Subject toggle */}
      <div className="flex gap-2 p-1 bg-[#f5f5f7] rounded-xl w-fit">
        {(['reading', 'maths', 'science'] as Subject[]).map((s) => (
          <button
            key={s}
            onClick={() => { setSubject(s); setScore('') }}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              subject === s
                ? 'bg-white text-[#4F46E5] shadow-sm'
                : 'text-[#6e6e73] hover:text-[#1d1d1f]'
            }`}
          >
            {SUBJECT_LABELS[s]}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="max-w-xs">
        <label className="block">
          <span className="text-sm font-semibold text-[#1d1d1f]">PISA {SUBJECT_LABELS[subject]} score</span>
          <input
            type="number"
            inputMode="numeric"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            placeholder="e.g. 495"
            className="mt-1.5 w-full rounded-xl border border-[#d2d2d7] bg-white px-4 py-3 text-sm text-[#1d1d1f] focus:outline-none focus:border-[#4F46E5]"
          />
        </label>
        <p className="text-xs text-[#6e6e73] mt-1.5">Scores typically range from ~200 to ~700. OECD average ≈ {oecdAvg.avg}.</p>
      </div>

      {/* Result */}
      {level ? (
        <div className="rounded-2xl bg-[#f5f5f7] border border-[#d2d2d7] p-5 space-y-2">
          <p className="text-xs text-[#6e6e73]">
            A PISA {SUBJECT_LABELS[subject]} score of <strong className="text-[#1d1d1f]">{scoreNum}</strong> is
          </p>
          <div className="flex items-baseline gap-3 flex-wrap">
            <p className={`text-xl font-bold ${level.color}`}>{level.level}</p>
            <span className="text-sm text-[#6e6e73]">({level.description})</span>
          </div>
          <p className="text-sm text-[#3d3d3f] leading-relaxed">{level.canDo}</p>
          {aboveOecd && (
            <p className="text-xs text-emerald-600 font-medium">
              Above the OECD international average ({oecdAvg.avg})
            </p>
          )}
          {!aboveOecd && valid && (
            <p className="text-xs text-amber-600 font-medium">
              Below the OECD international average ({oecdAvg.avg})
            </p>
          )}
        </div>
      ) : (
        <p className="text-sm text-[#6e6e73]">Enter a PISA score (100–850) to see the proficiency level and what it means.</p>
      )}

      {/* Level scale */}
      <div>
        <p className="text-xs font-semibold text-[#6e6e73] uppercase tracking-wider mb-2">
          PISA proficiency scale
        </p>
        <div className="space-y-1.5">
          {[...PISA_LEVELS].reverse().map((l) => (
            <div
              key={l.key}
              className={`flex items-center gap-3 rounded-xl px-4 py-2.5 border text-sm transition-colors ${
                level?.key === l.key
                  ? 'bg-[#eef2ff] border-[#c7d2fe]'
                  : 'bg-[#f5f5f7] border-[#d2d2d7]'
              }`}
            >
              <span className={`font-bold w-14 shrink-0 ${l.color}`}>{l.level}</span>
              <span className="text-[#6e6e73] tabular-nums text-xs w-24 shrink-0">{l.scoreRange}</span>
              <span className="text-[#3d3d3f] text-xs leading-snug">{l.description}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Country comparison */}
      {level && (
        <div>
          <p className="text-xs font-semibold text-[#6e6e73] uppercase tracking-wider mb-2">
            Country averages for context (PISA 2025)
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {COUNTRY_AVERAGES.map(({ country, flag, avg }) => (
              <div
                key={country}
                className={`rounded-xl px-3 py-2 border text-xs flex items-center gap-2 transition-colors ${
                  valid && scoreNum >= avg
                    ? 'bg-[#eef2ff] border-[#c7d2fe]'
                    : 'bg-[#f5f5f7] border-[#d2d2d7]'
                }`}
              >
                <span className="text-base">{flag}</span>
                <div>
                  <div className="font-semibold text-[#1d1d1f] leading-tight">{country}</div>
                  <div className="text-[#6e6e73] tabular-nums">{avg}</div>
                </div>
              </div>
            ))}
          </div>
          {valid && (
            <p className="text-[11px] text-[#94A3B8] mt-2">Highlighted countries = average scores your child meets or exceeds.</p>
          )}
        </div>
      )}

      {/* CTA */}
      {level && (
        <div className="rounded-2xl bg-indigo-600 p-5 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div>
            <p className="text-white font-bold text-sm mb-0.5">Build the skills PISA measures</p>
            <p className="text-indigo-200 text-xs leading-relaxed">Free adaptive assessment · Reading comprehension, Maths reasoning · personalised first score in ~10 min</p>
          </div>
          <Link
            href="/academic-assessment"
            onClick={() => trackEvent('cta_click', { label: 'pisa_estimator_result' })}
            className="shrink-0 bg-white text-indigo-600 font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-indigo-50 transition-colors whitespace-nowrap"
          >
            Start free assessment →
          </Link>
        </div>
      )}

      <p className="text-[11px] text-[#94A3B8] leading-relaxed">
        Proficiency levels use the OECD cut scores for Mathematics; Reading and Science differ slightly. Country averages
        are composite (Reading + Maths + Science) rounded to the nearest whole number, from PISA 2025 (OECD, September 2026). PISA scores are not
        directly comparable across subjects or cycles. Not an official OECD tool.
      </p>
    </div>
  )
}
