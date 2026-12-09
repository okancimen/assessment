// 11+ Standardised Age Score (SAS) → percentile + regional grammar school cut-off data.
// GL Assessment SAS: mean=100, SD=15. Percentiles are approximate from normal distribution.
// Cut-off scores are indicative — schools set their own thresholds annually and do not
// publish official floor scores. Always confirm with individual schools.

export interface ElevenPlusBand {
  key: string
  range: string
  percentile: string
  verdict: string
  color: string
}

const BANDS: { min: number; max: number; band: ElevenPlusBand }[] = [
  {
    min: 130, max: 999,
    band: {
      key: 'superselective',
      range: '98th percentile and above',
      percentile: '98th+',
      verdict: 'Top 2% — above the threshold for the most selective grammar schools nationally.',
      color: 'text-emerald-700',
    },
  },
  {
    min: 121, max: 129,
    band: {
      key: 'selective_high',
      range: '92nd–98th percentile',
      percentile: '92nd–98th',
      verdict: 'Top 8% — eligible for most selective grammar schools; above Buckinghamshire / Sutton Consortium thresholds.',
      color: 'text-emerald-600',
    },
  },
  {
    min: 115, max: 120,
    band: {
      key: 'selective_mid',
      range: '84th–91st percentile',
      percentile: '84th–91st',
      verdict: 'Top 16% — above many grammar school cut-offs; competitive for mid-tier schools.',
      color: 'text-emerald-600',
    },
  },
  {
    min: 111, max: 114,
    band: {
      key: 'borderline',
      range: '77th–83rd percentile',
      percentile: '77th–83rd',
      verdict: 'Borderline for many grammar schools — the typical cut-off threshold in areas like Sutton and Redbridge.',
      color: 'text-blue-700',
    },
  },
  {
    min: 106, max: 110,
    band: {
      key: 'kent_range',
      range: '70th–76th percentile',
      percentile: '70th–76th',
      verdict: 'Above average — may meet some Kent grammar school thresholds depending on the specific school and year.',
      color: 'text-blue-600',
    },
  },
  {
    min: 100, max: 105,
    band: {
      key: 'average',
      range: '50th–69th percentile',
      percentile: '50th–69th',
      verdict: 'Around the national average — below most grammar school cut-offs.',
      color: 'text-blue-500',
    },
  },
  {
    min: 1, max: 99,
    band: {
      key: 'below_avg',
      range: 'Below 50th percentile',
      percentile: '< 50th',
      verdict: 'Below the national average — not in the grammar school range.',
      color: 'text-amber-600',
    },
  },
]

export function classifyElevenPlus(sas: number): ElevenPlusBand | null {
  if (!Number.isInteger(sas) || sas < 50 || sas > 160) return null
  const match = BANDS.find((b) => sas >= b.min && sas <= b.max)
  return match?.band ?? null
}

export interface RegionalCutOff {
  id: string
  region: string
  schools: string
  cutOff: string
  note: string
}

export const REGIONAL_CUTOFFS: RegionalCutOff[] = [
  { id: 'bucks', region: 'Buckinghamshire', schools: 'All Bucks grammars', cutOff: '~121', note: 'Highest threshold nationally — standardised score after September test' },
  { id: 'sutton', region: 'Sutton Consortium (London)', schools: 'Wallington, Wilson\'s, Nonsuch, etc.', cutOff: '~111–112', note: 'Score calculated across multiple selective schools\' own tests' },
  { id: 'redbridge', region: 'Redbridge (London)', schools: 'Ilford County & Woodford County', cutOff: '~111', note: 'GL Assessment SAS; ranked by score within qualifying pool' },
  { id: 'barnet', region: 'Barnet (London)', schools: 'Queen Elizabeth\'s Boys', cutOff: '~119+', note: 'Own test; very high demand — QE is superselective in practice' },
  { id: 'kent', region: 'Kent', schools: '32+ grammar schools', cutOff: '~107–111', note: 'Threshold varies significantly by school and catchment; some use a banding system' },
  { id: 'essex', region: 'Essex / Southend (CSSE)', schools: 'Westcliff, Southend HS, etc.', cutOff: '~115–120', note: 'Competitive superselective; CEM-based test, different scale' },
  { id: 'hertfordshire', region: 'Hertfordshire', schools: 'Various e.g. St Albans, Watford', cutOff: '~111', note: 'GL SAS; threshold varies slightly by school and year' },
  { id: 'wirral', region: 'Wirral / Caldy Grange', schools: 'Various', cutOff: '~111', note: 'GL SAS benchmark; places awarded by rank within qualifying band' },
  { id: 'trafford', region: 'Trafford (Manchester)', schools: 'Altrincham / Sale / Stretford', cutOff: '~111', note: 'GL SAS; popular area — competition can push effective threshold higher' },
]

export const SAS_PERCENTILE_TABLE = [
  { sas: 135, percentile: '99th', grammarOutcome: 'All areas — well above most cut-offs' },
  { sas: 130, percentile: '98th', grammarOutcome: 'All areas — above all major cut-offs' },
  { sas: 125, percentile: '95th', grammarOutcome: 'All areas including Bucks' },
  { sas: 121, percentile: '92nd', grammarOutcome: 'All areas including Bucks (borderline)' },
  { sas: 118, percentile: '88th', grammarOutcome: 'Most areas except Bucks / Barnet' },
  { sas: 115, percentile: '84th', grammarOutcome: 'Many areas; borderline for Sutton / Herts' },
  { sas: 112, percentile: '79th', grammarOutcome: 'Borderline for Sutton, Redbridge, Herts, Wirral' },
  { sas: 111, percentile: '77th', grammarOutcome: 'Standard threshold for many areas' },
  { sas: 108, percentile: '71st', grammarOutcome: 'May qualify in Kent (varies by school)' },
  { sas: 100, percentile: '50th', grammarOutcome: 'Below all grammar school thresholds' },
]
