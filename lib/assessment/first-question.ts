import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'
import type { DifficultyLevel, Question } from '@/types'
import bank from './first-questions.json'

interface ReadyQuestion {
  topic: string
  question: string
  /** The first answer is the correct one. */
  answers: string[]
  explanation: string
}

const BANK = bank as Record<AssessmentLocale, Record<string, ReadyQuestion[]>>

/**
 * A ready-made question 1, so a new test starts at once and does not depend on the AI.
 * Covers every level getInitialDifficulty can return; null for any other level.
 */
export function pickFirstQuestion(
  locale: AssessmentLocale,
  difficulty: DifficultyLevel,
  age: number
): Omit<Question, 'id' | 'created_at'> | null {
  const choices = BANK[locale]?.[difficulty]
  if (!choices?.length) return null
  const picked = choices[Math.floor(Math.random() * choices.length)]

  const answers = [...picked.answers]
  for (let i = answers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[answers[i], answers[j]] = [answers[j], answers[i]]
  }
  const options = answers.map((text, i) => ({ id: 'ABCD'[i], text }))

  return {
    subject: 'english',
    topic: picked.topic,
    difficulty,
    age_min: Math.max(7, age - 1),
    age_max: Math.min(16, age + 1),
    question_text: picked.question,
    options,
    correct_answer: options.find((o) => o.text === picked.answers[0])!.id,
    explanation: picked.explanation,
  }
}
