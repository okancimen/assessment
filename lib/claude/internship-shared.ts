import type { InternshipTrack } from '@/types'

/** Answers A to D of every interest question, in this order. */
export const INTEREST_ORDER: InternshipTrack[] = ['tech', 'business', 'data_analytics', 'digital_marketing']

export const ageOf = (isUniversity: boolean) =>
  isUniversity ? 'a university student applying for a fellowship' : 'a 16-year-old student applying for an internship'
