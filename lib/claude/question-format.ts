import type Anthropic from '@anthropic-ai/sdk'
import type { QuestionOption } from '@/types'
import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'
import { isInLanguage, isTranslated } from './language'

function shuffleOptions(options: QuestionOption[], correctId: string): { options: QuestionOption[]; correct_answer: string } {
  if (!correctId) throw new Error('correct_answer missing from Claude response')
  const correctOpt = options.find((o) => o.id === correctId)
  if (!correctOpt) {
    const ids = ['A', 'B', 'C', 'D']
    return { options: options.map((o, i) => ({ id: ids[i], text: o.text })), correct_answer: correctId }
  }
  const shuffled = [...options].sort(() => Math.random() - 0.5)
  const ids = ['A', 'B', 'C', 'D']
  let newCorrectId = ''
  const reindexed = shuffled.map((opt, i) => {
    const id = ids[i]
    if (opt === correctOpt) newCorrectId = id  // reference equality — immune to text encoding issues
    return { id, text: opt.text }
  })
  if (!newCorrectId) {
    // Fallback: skip shuffle, assign by original index
    const fallback = options.map((o, i) => ({ id: ids[i], text: o.text }))
    return { options: fallback, correct_answer: ids[options.indexOf(correctOpt)] }
  }
  return { options: reindexed, correct_answer: newCorrectId }
}

// The API guarantees JSON in this shape. The model never sees option letters: they are
// assigned below in random order, so an explanation cannot name the wrong letter.
// "working" makes it solve the question before it commits to an answer; it is not stored.
const QUESTION_FIELDS = ['question_text', 'working', 'correct_answer', 'wrong_answer_1', 'wrong_answer_2', 'wrong_answer_3', 'explanation'] as const
const QUESTION_SCHEMA = {
  type: 'object',
  properties: Object.fromEntries(QUESTION_FIELDS.map((f) => [f, { type: 'string' }])),
  required: [...QUESTION_FIELDS],
  additionalProperties: false,
}

export const QUESTION_FORMAT = { type: 'json_schema' as const, schema: QUESTION_SCHEMA }

// A straight double quote would end a JSON field early, so each language gets marks that
// cannot be confused with it. Turkish and Chinese are converted to their usual marks below.
export const QUOTES: Record<AssessmentLocale, string> = {
  en: "single quotes ('like this')", tr: '«like this»', fr: '« like this »', es: '«like this»',
  ar: '«like this»', ru: '«like this»', zh: '「like this」',
}
const usualQuotes = (s: string, locale: AssessmentLocale) =>
  locale === 'tr' ? s.replace(/«\s*/g, '“').replace(/\s*»/g, '”') : locale === 'zh' ? s.replace(/「/g, '“').replace(/」/g, '”') : s

const looksCutOff = (s: string) =>
  !/[?.!:_)\]…”»’'"؟。？！：）」》]$/u.test(s) || (s.match(/[«“„「]/g)?.length ?? 0) !== (s.match(/[»”」]/g)?.length ?? 0)

/** Checks and cleans a reply in QUESTION_FORMAT, and puts the answers in a random order. */
export function readQuestion(
  message: Anthropic.Message,
  locale: AssessmentLocale,
  languageOk: (text: string) => boolean = (text) => isInLanguage(text, locale),
): { question_text: string; options: QuestionOption[]; correct_answer: string; explanation: string } {
  const content = message.content[0]
  if (content?.type !== 'text') throw new Error('Unexpected response type from Claude')

  if (message.stop_reason !== 'end_turn') throw new Error(`Question generation stopped early (${message.stop_reason})`)

  const raw = JSON.parse(content.text) as Record<(typeof QUESTION_FIELDS)[number], string>
  const parsed = {
    question_text: raw.question_text,
    options: [raw.correct_answer, raw.wrong_answer_1, raw.wrong_answer_2, raw.wrong_answer_3]
      .map((text, i): QuestionOption => ({ id: 'ABCD'[i] as QuestionOption['id'], text })),
    explanation: raw.explanation,
  }

  // Normalise math operator encodings so they always render correctly in JSX
  const fixOperators = (s: string) => s
    .replace(/&divide;/gi, '÷').replace(/&times;/gi, '×')
    .replace(/&minus;/gi, '−').replace(/&plus;/gi, '+')
    .replace(/&le;/gi, '≤').replace(/&ge;/gi, '≥')
    .replace(/&ne;/gi, '≠').replace(/&pi;/gi, 'π')
    .replace(/\\div\b/g, '÷').replace(/\\times\b/g, '×')
    .replace(/\\leq\b/g, '≤').replace(/\\geq\b/g, '≥')
    .replace(/\\neq\b/g, '≠').replace(/\\pi\b/g, 'π')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
  const tidy = (s: string) => usualQuotes(fixOperators(s.trim()), locale)
  parsed.question_text = tidy(parsed.question_text)
  parsed.explanation = tidy(parsed.explanation)
  parsed.options = parsed.options.map((o) => ({ ...o, text: tidy(o.text) }))

  // A stray quotation mark can end a field early, which leaves half a question.
  if (looksCutOff(parsed.question_text) || looksCutOff(parsed.explanation)) throw new Error('Question looks cut off')
  // The model's own A-D list would not match the shuffled options on screen.
  if (/^\s*[A-DА-Г][).]\s/mu.test(parsed.question_text)) throw new Error('Question text lists its own options')

  // Validate no duplicate option texts
  const optionTexts = parsed.options.map((o) => (isTranslated(locale) ? o.text : o.text.toLowerCase()).trim())
  const uniqueTexts = new Set(optionTexts)
  if (uniqueTexts.size < parsed.options.length) {
    throw new Error('Duplicate option texts detected')
  }

  if (!languageOk([parsed.question_text, ...parsed.options.map((o) => o.text)].join('\n'))) throw new Error(`Question is not in the requested language (${locale})`)

  // Shuffle options so correct answer lands in a random position
  return { question_text: parsed.question_text, explanation: parsed.explanation, ...shuffleOptions(parsed.options, 'A') }
}
