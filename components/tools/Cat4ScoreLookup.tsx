'use client'

import { useState } from 'react'
import Link from 'next/link'
import { classifyCat4, CAT4_STANINE_TABLE, CAT4_BENCHMARKS } from '@/lib/cat4-data'
import { trackEvent } from '@/lib/analytics'

export default function Cat4ScoreLookup() {
  const [sas, setSas] = useState('')
  const sasNum = Number.parseInt(sas, 10)
  const valid = Number.isFinite(sasNum) && sasNum >= 50 && sasNum <= 160
  const band = valid ? classifyCat4(sasNum) : null

  return (
    <div className="bg-white rounded-3xl border border-[#d2d2d7] p-6 sm:p-8 space-y-6">
      {/* Input */}
      <div className="max-w-xs">
        <label className="block">
          <span className="text-sm font-semibold text-[#1d1d1f]">CAT4 Composite SAS score</span>
          <input
            type="number"
            inputMode="numeric"
            value={sas}
            onChange={(e) => setSas(e.target.value)}
            placeholder="e.g. 118"
            className="mt-1.5 w-full rounded-xl border border-[#d2d2d7] bg-white px-4 py-3 text-sm text-[#1d1d1f] focus:outline-none focus:border-[#4F46E5]"
          />
        </label>
        <p className="text-xs text-[#6e6e73] mt-1.5">Enter the Composite SAS from your child&apos;s CAT4 report (typically 70–140).</p>
      </div>

      {/* Result */}
      {band ? (
        <div className="rounded-2xl bg-[#f5f5f7] border border-[#d2d2d7] p-5">
          <p className="text-xs text-[#6e6e73] mb-1">
            A Composite SAS of <strong className="text-[#1d1d1f]">{sasNum}</strong> is
          </p>
          <div className="flex items-baseline gap-3 flex-wrap">
            <p className={`text-xl font-bold ${band.color}`}>{band.range}</p>
            <span className="text-sm font-semibold bg-white border border-[#d2d2d7] rounded-lg px-2.5 py-1 text-[#1d1d1f]">
              Stanine {band.stanine}
            </span>
          </div>
          <p className="text-sm text-[#3d3d3f] mt-2 leading-relaxed">{band.schoolMeaning}</p>
        </div>
      ) : (
        <p className="text-sm text-[#6e6e73]">Enter a CAT4 SAS score (50–160) to see the stanine and percentile band.</p>
      )}

      {/* Benchmark reference strip */}
      <div>
        <p className="text-xs font-semibold text-[#6e6e73] uppercase tracking-wider mb-2">
          CAT4 key benchmarks
        </p>
        <div className="grid grid-cols-4 gap-2 text-center">
          {CAT4_BENCHMARKS.map(({ label, sas: v }) => (
            <div
              key={label}
              className={`rounded-xl py-2 border transition-colors ${
                valid && sasNum >= v
                  ? 'bg-[#eef2ff] border-[#c7d2fe]'
                  : 'bg-[#f5f5f7] border-[#d2d2d7]'
              }`}
            >
              <div className="text-[10px] text-[#6e6e73]">{label}</div>
              <div className="text-sm font-bold text-[#1d1d1f] tabular-nums">{v}</div>
            </div>
          ))}
        </div>
        {valid && (
          <p className="text-[11px] text-[#94A3B8] mt-2">Highlighted columns = percentile benchmarks your child meets or exceeds.</p>
        )}
      </div>

      {/* Gifted note */}
      {band && (band.stanine === 8 || band.stanine === 9) && (
        <div className="rounded-2xl bg-[#f0fdf4] border border-[#bbf7d0] p-4">
          <p className="text-sm font-semibold text-emerald-800 mb-1">Gifted / G&T identification range</p>
          <p className="text-sm text-emerald-700 leading-relaxed">
            UAE and UK schools typically begin G&T nomination at Stanine 8–9 (SAS 119+). Most GEMS, Taaleem and
            Innoventures school gifted programmes screen at Composite SAS 120+.
            A single-battery SAS 125+ can also trigger domain-specific enrichment even if the Composite is lower.
          </p>
        </div>
      )}

      {/* CTA */}
      {band && (
        <div className="rounded-2xl bg-indigo-600 p-5 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div>
            <p className="text-white font-bold text-sm mb-0.5">Find out what your child needs to work on</p>
            <p className="text-indigo-200 text-xs leading-relaxed">Free adaptive assessment · Verbal, Quantitative & Non-Verbal Reasoning · first score in ~10 min</p>
          </div>
          <Link
            href="/academic-assessment"
            onClick={() => trackEvent('cta_click', { label: 'cat4_lookup_result' })}
            className="shrink-0 bg-white text-indigo-600 font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-indigo-50 transition-colors whitespace-nowrap"
          >
            Start free assessment →
          </Link>
        </div>
      )}

      <p className="text-[11px] text-[#94A3B8] leading-relaxed">
        Approximate, based on GL Assessment&apos;s published SAS→stanine conversion bands. Percentiles derived from
        normal distribution (mean 100, SD 15). Not intended for placement decisions — always refer to the official
        CAT4 report and your school&apos;s admissions team.
      </p>
    </div>
  )
}
