// Single source of truth for every NWEA MAP Growth figure on the site: pages,
// calculators, blog tables, FAQs, translations and /api/data/map-norms all read
// from here. Do not hard-code RIT values anywhere else (public/llms*.txt are
// static files, so update those by hand if these numbers change).
//
// Source: NWEA, 2025 MAP Growth Norms Technical Manual, tables A.1, A.3, A.5
// (student achievement: mean, SD) and C.1, C.3, C.5 (student growth).
// NWEA computes a percentile as the normal CDF of (score - mean) / SD
// (manual section 3.2.2), so any RIT can be converted exactly. The 25th, 50th,
// 75th, 90th and 95th values below match the manual's published tables; NWEA
// does not publish the 99th, which we derive with the same formula.

export type MapSubject = 'math' | 'reading' | 'language'
export type MapSeason = 'fall' | 'winter' | 'spring'
export type MapPercentile = 25 | 50 | 75 | 90 | 95 | 99
type MeanSd = readonly [mean: number, sd: number]

export interface MapNormRow {
  grade: string
  fall: MeanSd
  winter: MeanSd
  spring: MeanSd
}

export interface MapGrowthRow {
  grade: string
  fallToWinter: number
  winterToSpring: number
  fallToSpring: number
  fallToSpringSd: number
}

export const MAP_NORMS_SOURCE = {
  name: 'NWEA 2025 MAP Growth norms',
  url: 'https://www.nwea.org/uploads/MAP-Growth-Norms-Technical-Manual.pdf',
}

export const MAP_SUBJECTS: MapSubject[] = ['math', 'reading', 'language']
export const MAP_SEASONS: MapSeason[] = ['fall', 'winter', 'spring']
export const MAP_PERCENTILES: MapPercentile[] = [25, 50, 75, 90, 95, 99]

export const SUBJECT_LABEL: Record<MapSubject, string> = {
  math: 'Math',
  reading: 'Reading',
  language: 'Language Usage',
}
export const SEASON_LABEL: Record<MapSeason, string> = { fall: 'Fall', winter: 'Winter', spring: 'Spring' }

export const MAP_NORMS: Record<MapSubject, MapNormRow[]> = {
  math: [
    { grade: 'K', fall: [141.17, 12.29], winter: [150.65, 12.57], spring: [157.77, 13.04] },
    { grade: '1', fall: [159.29, 13.40], winter: [168.26, 13.83], spring: [174.99, 14.32] },
    { grade: '2', fall: [172.87, 15.44], winter: [181.20, 15.70], spring: [187.46, 16.07] },
    { grade: '3', fall: [184.05, 15.54], winter: [192.65, 16.34], spring: [199.10, 17.03] },
    { grade: '4', fall: [197.03, 15.91], winter: [204.48, 17.02], spring: [210.07, 18.04] },
    { grade: '5', fall: [206.23, 16.23], winter: [211.82, 17.42], spring: [216.01, 18.44] },
    { grade: '6', fall: [210.23, 15.99], winter: [216.00, 17.35], spring: [220.33, 18.47] },
    { grade: '7', fall: [217.21, 17.22], winter: [221.00, 18.36], spring: [223.85, 19.29] },
    { grade: '8', fall: [222.05, 18.33], winter: [225.95, 19.31], spring: [228.87, 20.16] },
    { grade: '9', fall: [224.90, 17.67], winter: [227.14, 19.17], spring: [228.82, 21.08] },
    { grade: '10', fall: [226.80, 18.58], winter: [229.40, 20.19], spring: [231.36, 22.23] },
    { grade: '11', fall: [229.19, 20.48], winter: [231.36, 21.85], spring: [233.00, 23.16] },
    { grade: '12', fall: [228.14, 20.95], winter: [229.85, 21.81], spring: [231.13, 23.28] },
  ],
  reading: [
    { grade: 'K', fall: [138.07, 9.36], winter: [146.01, 11.01], spring: [151.96, 12.77] },
    { grade: '1', fall: [155.37, 12.85], winter: [162.51, 14.04], spring: [167.87, 15.52] },
    { grade: '2', fall: [170.06, 17.13], winter: [176.70, 17.14], spring: [181.68, 17.34] },
    { grade: '3', fall: [184.69, 18.30], winter: [189.89, 18.13], spring: [193.79, 18.15] },
    { grade: '4', fall: [195.92, 17.99], winter: [199.45, 17.76], spring: [202.09, 17.74] },
    { grade: '5', fall: [203.67, 17.45], winter: [206.36, 17.21], spring: [208.37, 17.15] },
    { grade: '6', fall: [208.95, 16.84], winter: [210.72, 16.70], spring: [212.04, 16.67] },
    { grade: '7', fall: [212.34, 16.74], winter: [213.77, 16.83], spring: [214.83, 17.00] },
    { grade: '8', fall: [215.72, 17.03], winter: [216.92, 17.04], spring: [217.82, 17.16] },
    { grade: '9', fall: [216.20, 18.10], winter: [216.76, 18.14], spring: [217.17, 18.30] },
    { grade: '10', fall: [217.76, 17.98], winter: [218.16, 18.04], spring: [218.46, 18.26] },
    { grade: '11', fall: [218.20, 18.14], winter: [217.97, 18.38], spring: [217.80, 18.77] },
    { grade: '12', fall: [217.62, 18.87], winter: [216.83, 18.99], spring: [216.23, 19.47] },
  ],
  language: [
    { grade: '2', fall: [170.48, 16.52], winter: [177.57, 16.41], spring: [182.88, 16.62] },
    { grade: '3', fall: [184.42, 17.37], winter: [189.58, 17.00], spring: [193.44, 16.93] },
    { grade: '4', fall: [194.69, 16.81], winter: [198.45, 16.46], spring: [201.27, 16.26] },
    { grade: '5', fall: [201.87, 16.09], winter: [204.79, 15.79], spring: [206.97, 15.67] },
    { grade: '6', fall: [206.49, 15.67], winter: [208.57, 15.68], spring: [210.12, 15.78] },
    { grade: '7', fall: [210.08, 15.81], winter: [211.77, 15.81], spring: [213.03, 15.88] },
    { grade: '8', fall: [213.72, 15.67], winter: [215.33, 15.77], spring: [216.54, 15.93] },
    { grade: '9', fall: [213.91, 16.59], winter: [214.85, 16.79], spring: [215.55, 17.04] },
    { grade: '10', fall: [215.86, 17.06], winter: [216.74, 17.21], spring: [217.40, 17.44] },
    { grade: '11', fall: [217.60, 17.19], winter: [218.07, 17.45], spring: [218.43, 17.80] },
  ],
}

export const MAP_GROWTH: Record<MapSubject, MapGrowthRow[]> = {
  math: [
    { grade: 'K', fallToWinter: 9.49, winterToSpring: 7.12, fallToSpring: 16.61, fallToSpringSd: 8.81 },
    { grade: '1', fallToWinter: 8.97, winterToSpring: 6.73, fallToSpring: 15.70, fallToSpringSd: 8.06 },
    { grade: '2', fallToWinter: 8.33, winterToSpring: 6.25, fallToSpring: 14.59, fallToSpringSd: 8.36 },
    { grade: '3', fallToWinter: 8.60, winterToSpring: 6.45, fallToSpring: 15.05, fallToSpringSd: 7.84 },
    { grade: '4', fallToWinter: 7.45, winterToSpring: 5.59, fallToSpring: 13.04, fallToSpringSd: 8.05 },
    { grade: '5', fallToWinter: 5.59, winterToSpring: 4.19, fallToSpring: 9.78, fallToSpringSd: 7.83 },
    { grade: '6', fallToWinter: 5.77, winterToSpring: 4.33, fallToSpring: 10.11, fallToSpringSd: 8.10 },
    { grade: '7', fallToWinter: 3.80, winterToSpring: 2.85, fallToSpring: 6.64, fallToSpringSd: 8.25 },
    { grade: '8', fallToWinter: 3.90, winterToSpring: 2.93, fallToSpring: 6.83, fallToSpringSd: 8.70 },
    { grade: '9', fallToWinter: 2.24, winterToSpring: 1.68, fallToSpring: 3.92, fallToSpringSd: 14.72 },
    { grade: '10', fallToWinter: 2.61, winterToSpring: 1.95, fallToSpring: 4.56, fallToSpringSd: 15.81 },
    { grade: '11', fallToWinter: 2.18, winterToSpring: 1.63, fallToSpring: 3.81, fallToSpringSd: 12.42 },
    { grade: '12', fallToWinter: 1.71, winterToSpring: 1.28, fallToSpring: 2.99, fallToSpringSd: 18.19 },
  ],
  reading: [
    { grade: 'K', fallToWinter: 7.94, winterToSpring: 5.95, fallToSpring: 13.89, fallToSpringSd: 10.62 },
    { grade: '1', fallToWinter: 7.14, winterToSpring: 5.35, fallToSpring: 12.49, fallToSpringSd: 11.42 },
    { grade: '2', fallToWinter: 6.64, winterToSpring: 4.98, fallToSpring: 11.62, fallToSpringSd: 9.26 },
    { grade: '3', fallToWinter: 5.20, winterToSpring: 3.90, fallToSpring: 9.10, fallToSpringSd: 9.21 },
    { grade: '4', fallToWinter: 3.52, winterToSpring: 2.64, fallToSpring: 6.16, fallToSpringSd: 8.82 },
    { grade: '5', fallToWinter: 2.68, winterToSpring: 2.01, fallToSpring: 4.70, fallToSpringSd: 8.53 },
    { grade: '6', fallToWinter: 1.77, winterToSpring: 1.33, fallToSpring: 3.09, fallToSpringSd: 8.48 },
    { grade: '7', fallToWinter: 1.42, winterToSpring: 1.07, fallToSpring: 2.49, fallToSpringSd: 8.82 },
    { grade: '8', fallToWinter: 1.20, winterToSpring: 0.90, fallToSpring: 2.10, fallToSpringSd: 9.14 },
    { grade: '9', fallToWinter: 0.56, winterToSpring: 0.42, fallToSpring: 0.97, fallToSpringSd: 10.16 },
    { grade: '10', fallToWinter: 0.40, winterToSpring: 0.30, fallToSpring: 0.71, fallToSpringSd: 10.79 },
    { grade: '11', fallToWinter: -0.23, winterToSpring: -0.17, fallToSpring: -0.40, fallToSpringSd: 11.92 },
    { grade: '12', fallToWinter: -0.80, winterToSpring: -0.60, fallToSpring: -1.39, fallToSpringSd: 13.41 },
  ],
  language: [
    { grade: '2', fallToWinter: 7.09, winterToSpring: 5.31, fallToSpring: 12.40, fallToSpringSd: 9.29 },
    { grade: '3', fallToWinter: 5.16, winterToSpring: 3.87, fallToSpring: 9.02, fallToSpringSd: 8.67 },
    { grade: '4', fallToWinter: 3.76, winterToSpring: 2.82, fallToSpring: 6.57, fallToSpringSd: 7.98 },
    { grade: '5', fallToWinter: 2.91, winterToSpring: 2.19, fallToSpring: 5.10, fallToSpringSd: 7.82 },
    { grade: '6', fallToWinter: 2.07, winterToSpring: 1.56, fallToSpring: 3.63, fallToSpringSd: 7.97 },
    { grade: '7', fallToWinter: 1.69, winterToSpring: 1.27, fallToSpring: 2.95, fallToSpringSd: 8.07 },
    { grade: '8', fallToWinter: 1.61, winterToSpring: 1.21, fallToSpring: 2.82, fallToSpringSd: 8.21 },
    { grade: '9', fallToWinter: 0.94, winterToSpring: 0.70, fallToSpring: 1.64, fallToSpringSd: 9.18 },
    { grade: '10', fallToWinter: 0.88, winterToSpring: 0.66, fallToSpring: 1.54, fallToSpringSd: 9.74 },
    { grade: '11', fallToWinter: 0.47, winterToSpring: 0.36, fallToSpring: 0.83, fallToSpringSd: 10.31 },
  ],
}

const Z: Record<MapPercentile, number> = { 25: -0.67449, 50: 0, 75: 0.67449, 90: 1.28155, 95: 1.64485, 99: 2.32635 }

function findRow(subject: MapSubject, grade: string | number): MapNormRow {
  const row = MAP_NORMS[subject].find((r) => r.grade === String(grade))
  if (!row) throw new Error(`No MAP norms for ${subject} grade ${grade}`)
  return row
}

export function gradeLabel(grade: string | number): string {
  return String(grade) === 'K' ? 'Kindergarten' : `Grade ${grade}`
}

/** RIT score at a percentile. */
export function ritAt(subject: MapSubject, grade: string | number, percentile: MapPercentile, season: MapSeason = 'fall'): number {
  const [mean, sd] = findRow(subject, grade)[season]
  return Math.round(mean + Z[percentile] * sd)
}

// Standard normal CDF (Abramowitz & Stegun 26.2.17, error < 7.5e-8)
function normalCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z))
  const tail =
    0.3989422804 * Math.exp((-z * z) / 2) *
    t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))))
  return z > 0 ? 1 - tail : tail
}

/** National percentile (1 to 99) of a RIT score. */
export function percentileOf(subject: MapSubject, grade: string | number, rit: number, season: MapSeason = 'fall'): number {
  const [mean, sd] = findRow(subject, grade)[season]
  return Math.min(99, Math.max(1, Math.round(normalCdf((rit - mean) / sd) * 100)))
}

export function ordinal(n: number): string {
  const tens = n % 100
  if (tens >= 11 && tens <= 13) return `${n}th`
  return `${n}${['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`
}

// Shorthands for prose, e.g. `${mathRit(5, 90)}`
export const mathRit = (grade: string | number, percentile: MapPercentile, season?: MapSeason) => ritAt('math', grade, percentile, season)
export const readingRit = (grade: string | number, percentile: MapPercentile, season?: MapSeason) => ritAt('reading', grade, percentile, season)
export const languageRit = (grade: string | number, percentile: MapPercentile, season?: MapSeason) => ritAt('language', grade, percentile, season)

/** Fall [math average, math 75th, reading average, reading 75th] cells for the translated guides. */
export function fallAverageAnd75thCells(grade: string | number): string[] {
  return [mathRit(grade, 50), mathRit(grade, 75), readingRit(grade, 50), readingRit(grade, 75)].map(String)
}

export function growthOf(subject: MapSubject, grade: string | number): MapGrowthRow {
  const row = MAP_GROWTH[subject].find((r) => r.grade === String(grade))
  if (!row) throw new Error(`No MAP growth norms for ${subject} grade ${grade}`)
  return row
}

export interface RitBand {
  verdict: string
  /** tailwind text color */
  color: string
  /** 90th percentile or above, the usual gifted referral trigger */
  giftedRange: boolean
}

export function describePercentile(percentile: number): RitBand {
  if (percentile >= 95) return { verdict: 'Top 5% nationally. Within the range most gifted programs screen for.', color: 'text-emerald-700', giftedRange: true }
  if (percentile >= 90) return { verdict: 'Top 10% nationally. Many districts refer students for gifted evaluation from here.', color: 'text-emerald-700', giftedRange: true }
  if (percentile >= 75) return { verdict: 'A strong score: above three in four students in the same grade.', color: 'text-blue-600', giftedRange: false }
  if (percentile >= 50) return { verdict: 'At or above the national average for the grade.', color: 'text-blue-600', giftedRange: false }
  if (percentile >= 25) return { verdict: 'Below the average but within the typical range for the grade.', color: 'text-amber-600', giftedRange: false }
  return { verdict: 'Below the typical range for the grade. Worth asking the teacher which skills to work on.', color: 'text-amber-700', giftedRange: false }
}
