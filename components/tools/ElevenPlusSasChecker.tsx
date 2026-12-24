'use client'

import { useState } from 'react'
import Link from 'next/link'
import { classifyElevenPlus, REGIONAL_CUTOFFS, SAS_PERCENTILE_TABLE } from '@/lib/eleven-plus-data'
import { trackEvent } from '@/lib/analytics'

export default function ElevenPlusSasChecker() {
  const [sas, setSas] = useState('')
  const [region, setRegion] = useState('all')

  const sasNum = Number.parseInt(sas, 10)
  const valid = Number.isFinite(sasNum) && sasNum >= 50 && sasNum <= 160
  const band = valid ? classifyElevenPlus(sasNum) : null

  const selectedRegion = region !== 'all'
    ? REGIONAL_CUTOFFS.find((r) => r.id === region)
    : null

  const checkCutOff = (cutOffStr: string): 'meets' | 'borderline' | 'below' => {
    const match = cutOffStr.match(/~?(\d+)(?:–(\d+))?/)
    if (!match || !valid) return 'below'
    const low = parseInt(match[1], 10)
    const high = match[2] ? parseInt(match[2], 10) : low
    if (sasNum >= high) return 'meets'
    if (sasNum >= low) return 'borderline'
    return 'below'
  }

  const regionResult = selectedRegion ? checkCutOff(selectedRegion.cutOff) : null

  return (
    <div className="bg-white rounded-3xl border border-[#d2d2d7] p-6 sm:p-8 space-y-6">
      {/* Inputs */}
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-semibold text-[#1d1d1f]">11+ SAS score</span>
          <input
            type="number"
            inputMode="numeric"
            value={sas}
            onChange={(e) => setSas(e.target.value)}
            placeholder="e.g. 115"
            className="mt-1.5 w-full rounded-xl border border-[#d2d2d7] bg-white px-4 py-3 text-sm text-[#1d1d1f] focus:outline-none focus:border-[#4F46E5]"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-[#1d1d1f]">Region (optional)</span>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#d2d2d7] bg-white px-4 py-3 text-sm text-[#1d1d1f] focus:outline-none focus:border-[#4F46E5]"
          >
            <option value="all">All areas (national)</option>
            {REGIONAL_CUTOFFS.map((r) => (
              <option key={r.id} value={r.id}>{r.region}</option>
            ))}
          </select>
        </label>
      </div>

      {/* Result */}
      {band ? (
        <div className="space-y-3">
          <div className="rounded-2xl bg-[#f5f5f7] border border-[#d2d2d7] p-5">
            <p className="text-xs text-[#6e6e73] mb-1">
              An SAS of <strong className="text-[#1d1d1f]">{sasNum}</strong> is
            </p>
            <p className={`text-xl font-bold ${band.color}`}>{band.range}</p>
            <p className="text-sm text-[#3d3d3f] mt-1.5 leading-relaxed">{band.verdict}</p>
          </div>

          {selectedRegion && regionResult && (
            <div className={`rounded-2xl border p-4 ${
              regionResult === 'meets'
                ? 'bg-emerald-50 border-emerald-200'
                : regionResult === 'borderline'
                ? 'bg-amber-50 border-amber-200'
                : 'bg-red-50 border-red-100'
            }`}>
              <p className="text-sm font-semibold mb-1 text-gray-900">{selectedRegion.region}: {selectedRegion.schools}</p>
              <p className={`text-sm font-bold ${
                regionResult === 'meets' ? 'text-emerald-700' : regionResult === 'borderline' ? 'text-amber-700' : 'text-red-700'
              }`}>
                {regionResult === 'meets'
                  ? `✓ Meets indicative cut-off (${selectedRegion.cutOff})`
                  : regionResult === 'borderline'
                  ? `~ Borderline for cut-off (${selectedRegion.cutOff})`
                  : `✗ Below indicative cut-off (${selectedRegion.cutOff})`}
              </p>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">{selectedRegion.note}</p>
            </div>
          )}
        </div>
      ) : (
        <p className="text-sm text-[#6e6e73]">Enter an 11+ SAS score (50–160) to see the national percentile and grammar school eligibility.</p>
      )}

      {/* Key thresholds grid */}
      <div>
        <p className="text-xs font-semibold text-[#6e6e73] uppercase tracking-wider mb-2">
          Key thresholds
        </p>
        <div className="grid grid-cols-5 gap-1.5 text-center">
          {([
            ['111', '77th', 'Most areas'],
            ['115', '84th', 'Many areas'],
            ['121', '92nd', 'Bucks (std)'],
            ['125', '95th', 'Supersel.'],
            ['130', '98th', 'Top tier'],
          ] as [string, string, string][]).map(([v, pct, label]) => (
            <div
              key={v}
              className={`rounded-xl py-2 border transition-colors ${
                valid && sasNum >= parseInt(v, 10)
                  ? 'bg-[#eef2ff] border-[#c7d2fe]'
                  : 'bg-[#f5f5f7] border-[#d2d2d7]'
              }`}
            >
              <div className="text-[10px] text-[#6e6e73] leading-tight">{label}</div>
              <div className="text-sm font-bold text-[#1d1d1f] tabular-nums">{v}</div>
              <div className="text-[9px] text-[#6e6e73]">{pct}</div>
            </div>
          ))}
        </div>
        {valid && (
          <p className="text-[11px] text-[#94A3B8] mt-2">Highlighted = thresholds your child&apos;s score meets or exceeds.</p>
        )}
      </div>

      {/* CTA */}
      {band && (
        <div className="rounded-2xl bg-indigo-600 p-5 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div>
            <p className="text-white font-bold text-sm mb-0.5">Measure your child&apos;s 11+ readiness</p>
            <p className="text-indigo-200 text-xs leading-relaxed">Free adaptive assessment · Verbal Reasoning, Non-Verbal Reasoning & Maths · first score in ~10 min</p>
          </div>
          <Link
            href="/academic-assessment"
            onClick={() => trackEvent('cta_click', { label: '11plus_sas_checker_result' })}
            className="shrink-0 bg-white text-indigo-600 font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-indigo-50 transition-colors whitespace-nowrap"
          >
            Start free assessment →
          </Link>
        </div>
      )}

      <p className="text-[11px] text-[#94A3B8] leading-relaxed">
        Regional cut-off scores are indicative and based on published guidance, school prospectuses, and
        parent-reported results. Schools set their own thresholds annually and do not publish official floor
        scores. Always confirm with individual schools. Percentiles based on GL Assessment SAS (mean 100, SD 15).
      </p>
    </div>
  )
}
