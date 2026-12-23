import type { AssessmentStrings } from './types'

/** Separate file: QuestionCard also serves the English-only internship test and needs these as defaults. */
export const CARD_EN: AssessmentStrings['card'] & { question: string } = {
  back: 'Back',
  milestone5: 'A third of the way through — solid focus!',
  milestone10: "10 down, 5 to go — you're on a great run!",
  correct: 'Correct!',
  incorrect: 'Not quite',
  question: 'Question {n} of {total}',
}
export const TOPICS_EN: Record<string, string> = { number_operations: 'Numbers', data_handling: 'Data' }
