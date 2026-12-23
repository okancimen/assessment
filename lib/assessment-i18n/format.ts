import type { Subject } from '@/types'
import type { AssessmentStrings, ScoreBand } from './types'

/** Fills {placeholders}. */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key) => (key in values ? String(values[key]) : whole))
}

/** 0 (needs support) to 4 (exceptional). Same cut-offs as getScoreLabel. */
export function bandIndex(score: number): 0 | 1 | 2 | 3 | 4 {
  if (score < 85) return 0
  if (score < 95) return 1
  if (score < 110) return 2
  if (score < 120) return 3
  return 4
}

/** Cut-offs used on the guest results page and in its email. */
export function guestBandLabel(t: Pick<AssessmentStrings, 'bands' | 'wellAboveAverage'>, score: number): string {
  if (score >= 120) return t.wellAboveAverage
  if (score >= 110) return t.bands[3]
  if (score >= 90) return t.bands[2]
  if (score >= 80) return t.bands[1]
  return t.bands[0]
}

export function subjectInsight(t: AssessmentStrings, subject: Subject, score: number): string {
  const band: ScoreBand = score >= 130 ? 'exceptional' : score >= 115 ? 'above' : score >= 95 ? 'average' : 'below'
  const full = t.insights?.[subject]?.[band]
  if (full) return full
  const line = fmt(t.insightBand[band], { subject: t.subjects[subject] })
  return band === 'exceptional' ? line : `${line} ${t.insightTip[subject]}`
}

export function topicName(t: Pick<AssessmentStrings, 'topics'>, topic: string): string {
  return t.topics[topic] ?? topic.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}
