// PISA (Programme for International Student Assessment) proficiency level data.
// Based on PISA 2022 published cut scores (OECD) for Reading, Mathematics, and Science.
// Scores are approximately comparable across subjects but are set independently per domain.
// Country averages are from PISA 2022 results (OECD, 2023).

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
    description: 'Moderate (above OECD average of ~490)',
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

// PISA 2022 average composite scores (Reading + Maths + Science average, rounded)
export const COUNTRY_AVERAGES: PisaCountryAvg[] = [
  { country: 'Singapore', flag: '🇸🇬', avg: 561 },
  { country: 'Japan', flag: '🇯🇵', avg: 530 },
  { country: 'South Korea', flag: '🇰🇷', avg: 527 },
  { country: 'Canada', flag: '🇨🇦', avg: 516 },
  { country: 'Australia', flag: '🇦🇺', avg: 498 },
  { country: 'United Kingdom', flag: '🇬🇧', avg: 494 },
  { country: 'OECD Average', flag: '🌍', avg: 490 },
  { country: 'United States', flag: '🇺🇸', avg: 489 },
  { country: 'UAE', flag: '🇦🇪', avg: 450 },
  { country: 'Turkey', flag: '🇹🇷', avg: 444 },
  { country: 'Saudi Arabia', flag: '🇸🇦', avg: 388 },
]
