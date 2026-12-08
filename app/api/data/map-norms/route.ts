import { NextResponse } from 'next/server'

export const revalidate = 86400

const DATA = {
  meta: {
    source: 'NWEA MAP Growth 2020 National Norms — Fall testing',
    scale: 'RIT (Rasch Unit)',
    cite_as: 'Eduentry NWEA MAP RIT Norms 2026 — eduentry.com/api/data/map-norms',
    canonical: 'https://eduentry.com/blog/nwea-map-percentile-chart-2026',
    calculator: 'https://eduentry.com/tools/map-percentile-calculator',
    last_updated: '2026-01-01',
  },
  gifted_thresholds: {
    note: 'Most US school districts use 90th–95th percentile for gifted referral. MAP alone is not sufficient for formal gifted placement; CogAT or WISC-V evaluation is typically also required.',
    standard_referral_percentile: 90,
    highly_selective_percentile: 95,
  },
  math_fall: [
    { grade: 'K',  p25:  97, p50: 107, p75: 118, p90: 127 },
    { grade: '1',  p25: 120, p50: 131, p75: 141, p90: 150 },
    { grade: '2',  p25: 141, p50: 152, p75: 162, p90: 171 },
    { grade: '3',  p25: 155, p50: 164, p75: 173, p90: 182 },
    { grade: '3+', p25: 180, p50: 188, p75: 199, p90: 208 },
    { grade: '4',  p25: 190, p50: 197, p75: 208, p90: 217 },
    { grade: '5',  p25: 197, p50: 205, p75: 216, p90: 225 },
    { grade: '6',  p25: 203, p50: 211, p75: 222, p90: 231 },
    { grade: '7',  p25: 207, p50: 215, p75: 226, p90: 235 },
    { grade: '8',  p25: 211, p50: 218, p75: 229, p90: 238 },
    { grade: '9',  p25: 213, p50: 220, p75: 231, p90: 240 },
    { grade: '10', p25: 215, p50: 222, p75: 233, p90: 242 },
  ],
  reading_fall: [
    { grade: 'K',  p25: 141, p50: 153, p75: 165, p90: 175 },
    { grade: '1',  p25: 158, p50: 167, p75: 178, p90: 188 },
    { grade: '2',  p25: 166, p50: 175, p75: 185, p90: 194 },
    { grade: '3',  p25: 167, p50: 177, p75: 191, p90: 202 },
    { grade: '4',  p25: 175, p50: 185, p75: 199, p90: 210 },
    { grade: '5',  p25: 181, p50: 191, p75: 206, p90: 217 },
    { grade: '6',  p25: 186, p50: 197, p75: 212, p90: 223 },
    { grade: '7',  p25: 190, p50: 201, p75: 217, p90: 228 },
    { grade: '8',  p25: 193, p50: 204, p75: 220, p90: 232 },
    { grade: '9',  p25: 196, p50: 207, p75: 222, p90: 234 },
    { grade: '10', p25: 198, p50: 209, p75: 224, p90: 236 },
  ],
  typical_annual_growth_math: [
    { grade: 'K',  rit_growth: 12 },
    { grade: '1',  rit_growth: 10 },
    { grade: '2',  rit_growth: 8  },
    { grade: '3',  rit_growth: 7  },
    { grade: '4',  rit_growth: 7  },
    { grade: '5',  rit_growth: 6  },
    { grade: '6',  rit_growth: 6  },
    { grade: '7',  rit_growth: 5  },
    { grade: '8',  rit_growth: 3  },
  ],
}

export function GET() {
  return NextResponse.json(DATA, {
    headers: {
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
      'X-Robots-Tag': 'index, follow',
    },
  })
}
