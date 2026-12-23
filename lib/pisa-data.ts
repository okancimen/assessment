// PISA (Programme for International Student Assessment) proficiency level data.
// Cut scores are the OECD's for Mathematics; Reading and Science cut scores differ slightly.
// Country averages are derived from the PISA 2025 results in lib/pisa-2025-data.ts.

import { PISA_2025, PISA_2025_OECD_AVERAGE } from '@/lib/pisa-2025-data'

export interface PisaLevel {
  level: string
  key: 'below1' | 'l1' | 'l2' | 'l3' | 'l4' | 'l5' | 'l6'
  scoreRange: string
  minScore: number
  maxScore: number
  description: string
  canDo: string
  color: string
}

export const PISA_LEVELS: PisaLevel[] = [
  {
    level: 'Level 6',
    key: 'l6',
    scoreRange: '669 and above',
    minScore: 669,
    maxScore: 999,
    description: 'Expert / top 1–2% globally',
    canDo: 'Can integrate, synthesise and critically evaluate complex information from multiple sources; constructs arguments; solves problems requiring advanced reasoning.',
    color: 'text-emerald-700',
  },
  {
    level: 'Level 5',
    key: 'l5',
    scoreRange: '607–668',
    minScore: 607,
    maxScore: 668,
    description: 'Advanced (top ~8–10% globally)',
    canDo: 'Can work with unfamiliar contexts; integrate multiple information sources; construct explanations; demonstrate sophisticated understanding of complex material.',
    color: 'text-emerald-600',
  },
  {
    level: 'Level 4',
    key: 'l4',
    scoreRange: '545–606',
    minScore: 545,
    maxScore: 606,
    description: 'High proficiency (top ~25% globally)',
    canDo: 'Can handle complex tasks involving inference, comparison and contrast; can interpret and evaluate material critically; meets demands of a modern knowledge economy.',
    color: 'text-blue-700',
  },
  {
    level: 'Level 3',
    key: 'l3',
    scoreRange: '482–544',
    minScore: 482,
    maxScore: 544,
    description: 'Moderate (above the 2025 OECD average of 469)',
    canDo: 'Can perform procedures, integrate information, and explain outcomes in straightforward contexts. Likely to continue into further education.',
    color: 'text-blue-600',
  },
  {
    level: 'Level 2',
    key: 'l2',
    scoreRange: '420–481',
    minScore: 420,
    maxScore: 481,
    description: 'Baseline (OECD minimum threshold)',
    canDo: 'Can apply basic knowledge in familiar contexts; recognise main ideas; make simple connections. OECD considers Level 2 the minimum for full participation in society.',
    color: 'text-blue-500',
  },
  {
    level: 'Level 1',
    key: 'l1',
    scoreRange: '358–419',
    minScore: 358,
    maxScore: 419,
    description: 'Below baseline',
    canDo: 'Can perform only the simplest tasks — locate single pieces of information and apply basic procedures in clearly defined contexts.',
    color: 'text-amber-600',
  },
  {
    level: 'Below Level 1',
    key: 'below1',
    scoreRange: 'Below 358',
    minScore: 0,
    maxScore: 357,
    description: 'Significantly below baseline',
    canDo: 'Cannot reliably complete basic PISA tasks. May struggle with everyday literacy and numeracy tasks without targeted support.',
    color: 'text-red-600',
  },
]

export function classifyPisa(score: number): PisaLevel | null {
  if (!Number.isInteger(score) || score < 100 || score > 850) return null
  const match = PISA_LEVELS.find((l) => score >= l.minScore && score <= l.maxScore)
  return match ?? null
}

export interface PisaCountryAvg {
  country: string
  flag: string
  avg: number
}

const composite = (s: { math: number | null; reading: number | null; science: number | null }) =>
  Math.round((s.math! + s.reading! + s.science!) / 3)

const COMPARED: [name: string, label: string, flag: string][] = [
  ['B-S-J-Z (China)', 'China (B-S-J-Z)', '🇨🇳'],
  ['Singapore', 'Singapore', '🇸🇬'],
  ['Japan', 'Japan', '🇯🇵'],
  ['Korea', 'South Korea', '🇰🇷'],
  ['United Kingdom', 'United Kingdom', '🇬🇧'],
  ['Canada', 'Canada', '🇨🇦'],
  ['Australia', 'Australia', '🇦🇺'],
  ['United States', 'United States', '🇺🇸'],
  ['Türkiye', 'Türkiye', '🇹🇷'],
  ['France', 'France', '🇫🇷'],
  ['Spain', 'Spain', '🇪🇸'],
  ['United Arab Emirates', 'UAE', '🇦🇪'],
  ['Saudi Arabia', 'Saudi Arabia', '🇸🇦'],
]

// PISA 2025 composite scores (mean of Maths, Reading and Science, rounded), highest first
export const COUNTRY_AVERAGES: PisaCountryAvg[] = [
  { country: 'OECD Average', flag: '🌍', avg: composite(PISA_2025_OECD_AVERAGE) },
  ...COMPARED.map(([name, country, flag]) => ({
    country,
    flag,
    avg: composite(PISA_2025.find((c) => c.name === name)!),
  })),
].sort((a, b) => b.avg - a.avg)
