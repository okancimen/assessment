import type { AssessmentStrings } from './types'
import en from './en'
import tr from './tr'
import fr from './fr'
import es from './es'
import ar from './ar'
import ru from './ru'
import zh from './zh'
import { ASSESSMENT_LOCALES, type AssessmentLocale } from './locales'

export type { AssessmentStrings }

const DICTIONARIES: Record<AssessmentLocale, AssessmentStrings> = { en, tr, fr, es, ar, ru, zh }

/** Server-side lookup. Pass the result to client components so they ship one language, not seven. */
export function getAssessmentStrings(locale: unknown): AssessmentStrings {
  return DICTIONARIES[ASSESSMENT_LOCALES.find((l) => l === locale) ?? 'en']
}
