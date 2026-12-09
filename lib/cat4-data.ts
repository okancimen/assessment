// CAT4 Standardised Age Score (SAS) → Stanine → Percentile conversion.
// CAT4 uses mean=100, SD=15 (unlike CogAT which uses SD=16).
// Stanines derived from GL Assessment's published conversion bands.
// Percentiles are approximate — always defer to the official GL report.

export interface Cat4Band {
  key: 'st9' | 'st8' | 'st7' | 'st6' | 'st5' | 'st4' | 'st3' | 'st2' | 'st1'
  stanine: number
  range: string
  percentile: string
  schoolMeaning: string
  color: string
}

const BANDS: { min: number; max: number; band: Cat4Band }[] = [
  {
    min: 127, max: 999,
    band: {
      key: 'st9', stanine: 9,
      range: '96th percentile and above',
      percentile: '96th+',
      schoolMeaning: 'Gifted programme · select school eligibility',
      color: 'text-emerald-700',
    },
  },
  {
    min: 119, max: 126,
    band: {
      key: 'st8', stanine: 8,
      range: '89th–95th percentile',
      percentile: '89th–95th',
      schoolMeaning: 'G&T identification · top-set placement',
      color: 'text-emerald-600',
    },
  },
  {
    min: 112, max: 118,
    band: {
      key: 'st7', stanine: 7,
      range: '77th–88th percentile',
      percentile: '77th–88th',
      schoolMeaning: 'Above average · advanced set',
      color: 'text-blue-700',
    },
  },
  {
    min: 104, max: 111,
    band: {
      key: 'st6', stanine: 6,
      range: '60th–76th percentile',
      percentile: '60th–76th',
      schoolMeaning: 'Above average · standard advanced',
      color: 'text-blue-600',
    },
  },
  {
    min: 96, max: 103,
    band: {
      key: 'st5', stanine: 5,
      range: '40th–59th percentile',
      percentile: '40th–59th',
      schoolMeaning: 'Average · on-level placement',
      color: 'text-blue-500',
    },
  },
  {
    min: 89, max: 95,
    band: {
      key: 'st4', stanine: 4,
      range: '23rd–39th percentile',
      percentile: '23rd–39th',
      schoolMeaning: 'Below average · may benefit from support',
      color: 'text-amber-600',
    },
  },
  {
    min: 81, max: 88,
    band: {
      key: 'st3', stanine: 3,
      range: '11th–22nd percentile',
      percentile: '11th–22nd',
      schoolMeaning: 'Well below average · learning support',
      color: 'text-amber-600',
    },
  },
  {
    min: 73, max: 80,
    band: {
      key: 'st2', stanine: 2,
      range: '4th–10th percentile',
      percentile: '4th–10th',
      schoolMeaning: 'Learning support recommended',
      color: 'text-red-600',
    },
  },
  {
    min: 1, max: 72,
    band: {
      key: 'st1', stanine: 1,
      range: 'Below 4th percentile',
      percentile: '< 4th',
      schoolMeaning: 'Specialist review recommended',
      color: 'text-red-600',
    },
  },
]

export function classifyCat4(sas: number): Cat4Band | null {
  if (!Number.isInteger(sas) || sas < 50 || sas > 160) return null
  const match = BANDS.find((b) => sas >= b.min && sas <= b.max)
  return match?.band ?? null
}

export const CAT4_STANINE_TABLE = [
  { sas: '127+', stanine: 9, percentile: '96th–99th', meaning: 'Gifted programme · select school eligibility' },
  { sas: '119–126', stanine: 8, percentile: '89th–95th', meaning: 'G&T / gifted identification · top set' },
  { sas: '112–118', stanine: 7, percentile: '77th–88th', meaning: 'Above average · advanced set' },
  { sas: '104–111', stanine: 6, percentile: '60th–76th', meaning: 'Above average · standard advanced' },
  { sas: '96–103', stanine: 5, percentile: '40th–59th', meaning: 'Average · on-level placement' },
  { sas: '89–95', stanine: 4, percentile: '23rd–39th', meaning: 'Below average · review support' },
  { sas: '81–88', stanine: 3, percentile: '11th–22nd', meaning: 'Well below average · learning support' },
  { sas: '73–80', stanine: 2, percentile: '4th–10th', meaning: 'Learning support recommended' },
  { sas: '< 73', stanine: 1, percentile: '< 4th', meaning: 'Specialist review recommended' },
]

export const CAT4_BENCHMARKS = [
  { label: '50th', sas: 100 },
  { label: '75th', sas: 112 },
  { label: '89th (St8)', sas: 119 },
  { label: '96th (St9)', sas: 127 },
]
