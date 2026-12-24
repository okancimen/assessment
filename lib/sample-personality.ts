// Fixed, fictional sample profile for the public personality sample report
// (/sample-report/personality). No DB — purely illustrative so visitors can
// preview the real report before taking the assessment.
import type { Trait } from '@/lib/personality-questions'

export const SAMPLE_CHILD_NAME = 'Maya'
export const SAMPLE_CHILD_AGE = 11

// The 15 traits a child of 10–13 is assessed on. There are two questions per trait, each
// answered 1–5, so real scores move in half steps and these do too.
export const SAMPLE_TRAIT_SCORES: Record<string, number> = {
  curiosity: 5, creativity: 4.5, love_of_learning: 3.5,
  bravery: 4, perseverance: 2.5, honesty: 4, zest: 3.5,
  love: 4, kindness: 5,
  teamwork: 4, fairness: 3.5, leadership: 3,
  self_regulation: 2,
  gratitude: 3.5, humor: 3,
}

export const SAMPLE_TOP_STRENGTHS: Trait[] = ['curiosity', 'kindness', 'creativity']
export const SAMPLE_GROWTH_AREAS: Trait[] = ['self_regulation', 'perseverance']

// Made-up averages that show how the comparison looks. The page labels them as an example.
export const SAMPLE_PEER_AVG: Record<string, number> = {
  curiosity: 3.6, creativity: 3.5, love_of_learning: 3.4,
  bravery: 3.3, perseverance: 3.4, honesty: 3.7, zest: 3.6,
  love: 3.8, kindness: 3.9,
  teamwork: 3.6, fairness: 3.7, leadership: 3.2,
  self_regulation: 3.0,
  gratitude: 3.6, humor: 3.7,
}
