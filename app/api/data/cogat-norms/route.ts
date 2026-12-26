import { NextResponse } from 'next/server'

export const revalidate = 86400

const DATA = {
  meta: {
    source: 'Riverside Insights CogAT Form 7/8 national norms',
    scale: 'Standard Age Score (SAS), mean 100, SD 16',
    cite_as: 'CogAT scale by Riverside Insights; table shown at eduentry.com/api/data/cogat-norms',
    rights: 'CogAT and its norms belong to Riverside Insights. Eduentry shows them for reference and does not license them.',
    canonical: 'https://eduentry.com/blog/cogat-scores-explained',
    calculator: 'https://eduentry.com/us/cogat-score-lookup',
    important_note: 'CogAT uses SD 16 (not SD 15). CogAT SAS 125 ≠ CAT4 SAS 125 or WISC-V 125. Always compare within the same scale.',
    last_updated: '2026-01-01',
  },
  sas_to_percentile: [
    { sas: 70,  percentile: 3  },
    { sas: 75,  percentile: 5  },
    { sas: 80,  percentile: 9  },
    { sas: 85,  percentile: 14 },
    { sas: 88,  percentile: 18 },
    { sas: 90,  percentile: 22 },
    { sas: 95,  percentile: 31 },
    { sas: 100, percentile: 50 },
    { sas: 105, percentile: 63 },
    { sas: 110, percentile: 73 },
    { sas: 112, percentile: 77 },
    { sas: 115, percentile: 81 },
    { sas: 118, percentile: 85 },
    { sas: 120, percentile: 87 },
    { sas: 121, percentile: 90 },
    { sas: 125, percentile: 95 },
    { sas: 128, percentile: 96 },
    { sas: 130, percentile: 97 },
    { sas: 132, percentile: 98 },
    { sas: 135, percentile: 99 },
    { sas: 140, percentile: 99 },
    { sas: 145, percentile: 99 },
  ],
  gifted_programme_thresholds: {
    standard_gifted: {
      sas: 125,
      percentile: 95,
      note: 'Most common threshold for gifted programme qualification in US school districts.',
    },
    highly_selective: {
      sas: 130,
      percentile: 97,
      note: 'Required for highly selective gifted programmes (e.g., NYC G&T, Chicago SEES).',
    },
    most_selective: {
      sas: 132,
      percentile: 98,
      note: 'Required for the most selective magnet programmes.',
    },
  },
  batteries: ['Verbal Battery', 'Quantitative Battery', 'Non-Verbal Battery'],
  score_types: {
    SAS: 'Standard Age Score — primary composite score (mean 100, SD 16)',
    PR:  'Percentile Rank — percentage of same-age peers scoring at or below',
    Stanine: 'Stanine 1–9 — broad band score derived from SAS',
    'Age Score': 'The age at which the median student achieves the same raw score',
  },
}

export function GET() {
  return NextResponse.json(DATA, {
    headers: {
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
      'X-Robots-Tag': 'index, follow',
    },
  })
}
