import { NextResponse } from 'next/server'
import { MAP_GROWTH, MAP_NORMS, MAP_NORMS_SOURCE, ritAt, type MapSeason, type MapSubject } from '@/lib/nwea-rit-data'

export const revalidate = 86400

const table = (subject: MapSubject, season: MapSeason) =>
  MAP_NORMS[subject].map(({ grade }) => ({
    grade,
    p25: ritAt(subject, grade, 25, season),
    p50: ritAt(subject, grade, 50, season),
    p75: ritAt(subject, grade, 75, season),
    p90: ritAt(subject, grade, 90, season),
    p95: ritAt(subject, grade, 95, season),
  }))

const DATA = {
  meta: {
    source: `${MAP_NORMS_SOURCE.name} (student achievement)`,
    source_url: MAP_NORMS_SOURCE.url,
    scale: 'RIT (Rasch Unit)',
    cite_as: 'NWEA 2025 MAP Growth norms, as shown at eduentry.com/api/data/map-norms',
    rights: 'The norms belong to NWEA. Eduentry shows them for reference and does not license them.',
    canonical: 'https://eduentry.com/blog/nwea-map-percentile-chart-2026',
    calculator: 'https://eduentry.com/tools/map-percentile-calculator',
    last_updated: '2026-12-23',
  },
  gifted_thresholds: {
    note: 'Many US school districts use the 90th–95th percentile for gifted referral. MAP alone is not sufficient for formal gifted placement; CogAT or WISC-V evaluation is typically also required.',
    standard_referral_percentile: 90,
    highly_selective_percentile: 95,
  },
  math_fall: table('math', 'fall'),
  math_winter: table('math', 'winter'),
  math_spring: table('math', 'spring'),
  reading_fall: table('reading', 'fall'),
  reading_winter: table('reading', 'winter'),
  reading_spring: table('reading', 'spring'),
  language_usage_fall: table('language', 'fall'),
  language_usage_winter: table('language', 'winter'),
  language_usage_spring: table('language', 'spring'),
  // Mean fall-to-spring gain in RIT points
  typical_annual_growth_math: MAP_GROWTH.math.map((r) => ({ grade: r.grade, rit_growth: r.fallToSpring })),
  typical_annual_growth_reading: MAP_GROWTH.reading.map((r) => ({ grade: r.grade, rit_growth: r.fallToSpring })),
}

export function GET() {
  return NextResponse.json(DATA, {
    headers: {
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
      'X-Robots-Tag': 'index, follow',
    },
  })
}
