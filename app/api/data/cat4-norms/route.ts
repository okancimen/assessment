import { NextResponse } from 'next/server'

export const revalidate = 86400

const DATA = {
  meta: {
    source: 'GL Assessment CAT4 — Standard Age Score norms',
    scale: 'Standard Age Score (SAS), mean 100, SD 15, age-normalised',
    cite_as: 'CAT4 scale by GL Assessment; table shown at eduentry.com/api/data/cat4-norms',
    rights: 'CAT4 and its norms belong to GL Assessment. Eduentry shows them for reference and does not license them.',
    canonical: 'https://eduentry.com/blog/cat4-scores-by-age-2026',
    note: 'SAS 100 = 50th percentile at every age. Scores are age-normalised, so the same SAS has the same meaning regardless of the child\'s year group.',
    last_updated: '2026-01-01',
  },
  stanine_bands: [
    { stanine: 9, sas_range: '128+',     percentile_range: '97–99', label: 'Very High',       pct_min: 97, pct_max: 99 },
    { stanine: 8, sas_range: '120–127',  percentile_range: '90–96', label: 'High',             pct_min: 90, pct_max: 96 },
    { stanine: 7, sas_range: '112–119',  percentile_range: '77–89', label: 'Above Average',    pct_min: 77, pct_max: 89 },
    { stanine: 6, sas_range: '104–111',  percentile_range: '60–76', label: 'Slightly Above',   pct_min: 60, pct_max: 76 },
    { stanine: 5, sas_range: '97–103',   percentile_range: '40–59', label: 'Average',          pct_min: 40, pct_max: 59 },
    { stanine: 4, sas_range: '89–96',    percentile_range: '23–39', label: 'Slightly Below',   pct_min: 23, pct_max: 39 },
    { stanine: 3, sas_range: '82–88',    percentile_range: '11–22', label: 'Below Average',    pct_min: 11, pct_max: 22 },
    { stanine: 2, sas_range: '74–81',    percentile_range: '4–10',  label: 'Low',              pct_min: 4,  pct_max: 10 },
    { stanine: 1, sas_range: 'Below 74', percentile_range: 'Below 4', label: 'Very Low',       pct_min: 0,  pct_max: 3  },
  ],
  key_sas_to_percentile: [
    { sas: 70,  percentile: 2  },
    { sas: 75,  percentile: 5  },
    { sas: 80,  percentile: 9  },
    { sas: 85,  percentile: 16 },
    { sas: 90,  percentile: 25 },
    { sas: 95,  percentile: 37 },
    { sas: 100, percentile: 50 },
    { sas: 105, percentile: 63 },
    { sas: 110, percentile: 75 },
    { sas: 112, percentile: 79 },
    { sas: 115, percentile: 84 },
    { sas: 120, percentile: 91 },
    { sas: 125, percentile: 95 },
    { sas: 128, percentile: 97 },
    { sas: 130, percentile: 98 },
    { sas: 135, percentile: 99 },
  ],
  admissions_thresholds: {
    uae: {
      gifted_identification_khda: 'SAS 112+ (stanine 7, 77th percentile)',
      selective_schools_top_sets: 'SAS 115–120+ (84th–91st percentile)',
      schools: ['Dubai College', 'GEMS Wellington', 'Repton Dubai', 'JESS'],
    },
    uk: {
      selective_independent_schools: 'SAS 110–115+ (75th–84th percentile)',
      grammar_school_equivalent: 'SAS 111–118 outside London; SAS 121–132 for London super-selective',
    },
  },
  batteries: ['Verbal Reasoning', 'Quantitative Reasoning', 'Non-Verbal Reasoning', 'Spatial Ability'],
}

export function GET() {
  return NextResponse.json(DATA, {
    headers: {
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
      'X-Robots-Tag': 'index, follow',
    },
  })
}
