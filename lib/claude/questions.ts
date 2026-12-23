import Anthropic from '@anthropic-ai/sdk'
import { Subject, Question, QuestionOption, DifficultyLevel, SUBJECT_TOPICS } from '@/types'
import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'
import { LANGUAGE_NAMES, LANGUAGE_RULES, isInLanguage, isTranslated } from './language'

const client = new Anthropic()

function getAgeDescriptor(age: number): string {
  if (age <= 7) return 'early primary (age 6-7)'
  if (age <= 10) return 'primary (age 8-10)'
  if (age <= 12) return 'upper primary (age 11-12)'
  if (age <= 14) return 'early secondary (age 13-14)'
  return 'secondary (age 15-17)'
}

function getDifficultyDescriptor(level: number): string {
  if (level <= 2) return 'very easy, basic foundational concepts'
  if (level <= 4) return 'easy, straightforward application'
  if (level <= 6) return 'moderate, requires some reasoning'
  if (level <= 8) return 'challenging, requires multi-step thinking'
  return 'very challenging, advanced problem-solving'
}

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

const SUBJECT_PROMPTS: Record<Subject, string> = {
  english: `You are an expert question writer for standardised academic assessments (UK National Curriculum, Cambridge IGCSE level).
Your task is to generate English comprehension and language questions.
Focus areas rotate among: reading comprehension, grammar, spelling, punctuation, and vocabulary.
Every question must have exactly one correct answer that any qualified teacher would agree on.

GRAMMAR RULES — follow these without exception:
- Test exactly ONE grammatical rule per question (e.g. subject-verb agreement, pronoun case, dangling modifier, apostrophe use). Never write a sentence that contains multiple simultaneous errors and ask the student to "identify all errors" — that format is inherently ambiguous.
- Preferred grammar formats: (a) underline one portion of a sentence and ask what error it contains; (b) provide four versions of the same sentence and ask which is grammatically correct; (c) ask which word or phrase correctly completes a sentence.
- The correct answer must be unchallengeable: a single, isolated rule that every qualified English teacher would agree on with no edge-case ambiguity.

SPELLING RULES — follow these without exception:
- Use British English spellings throughout (e.g. behaviour, colour, recognise, fulfil).
- Provide four sentences and ask which one contains a misspelling. Ensure exactly one sentence has a misspelling and the other three are completely correct under British English. Double-check every word in every option before finalising.`,

  mathematics: `You are an expert question writer for standardised academic assessments (UK National Curriculum, PISA level).
Your task is to generate Mathematics questions.
Focus areas rotate among: number operations, algebra, geometry, data handling, and fractions/decimals.
Every question must have exactly one numerically correct answer. Verify your arithmetic before finalising.

OPERATOR SYMBOLS — use these exact Unicode characters, never HTML entities or LaTeX:
- Multiplication: × (not * or \\times or &times;)
- Division: ÷ (not / or \\div or &divide;)
- Less than or equal: ≤ (not <= or \\leq)
- Greater than or equal: ≥ (not >= or \\geq)
- Not equal: ≠ (not != or \\neq)
- Pi: π (not \\pi)
- Square root: √ (not \\sqrt)

QUESTION RULES:
- Ask exactly ONE question per question_text — never two sub-questions combined into one.
- Do not use markdown tables in question_text. Present data inline or in a short numbered list.

NUMBER THEORY RULES — follow these without exception:
- Before writing a number theory problem (prime factors, divisibility, LCM/HCF, etc.), work it out fully on paper first and confirm it produces a clean integer solution.
- When assigning multiple constraints to a number (e.g. N divided by p gives x, divided by q gives y), verify all constraints are mutually consistent — compute N from each constraint separately and confirm they agree.
- Never use "respectively" to assign quotients/remainders unless you have checked the ordering is consistent with any stated ordering of the variables (e.g. p ≤ q ≤ r implies N/p ≥ N/q ≥ N/r).
- If N² = k, verify k is a perfect square before using it.`,

  verbal_reasoning: `You are an expert question writer for 11+ and grammar school entrance assessments.
Your task is to generate Verbal Reasoning questions that test logical thinking with words — not knowledge recall.
Focus areas: word analogies (A:B::C:?), odd-one-out, word sequences, logical deduction, and classification.
The correct answer must be the only defensible choice; distractors must be clearly wrong.`,

  nonverbal_reasoning: `You are an expert question writer for 11+ and cognitive ability assessments.
Your task is to generate Non-Verbal Reasoning questions expressed in text (no images available).
Focus areas: completing sequences described in words, identifying the odd shape out, matrix reasoning described textually, and spatial relationships.
The pattern or rule must be unambiguous — there must be exactly one valid completion or answer.`,
}

// Outside English, the "english" subject tests the child's own language, and every
// other subject is written directly in that language rather than translated.
function systemPrompt(subject: Subject, locale: AssessmentLocale): string {
  if (!isTranslated(locale)) return SUBJECT_PROMPTS[subject]
  const language = LANGUAGE_NAMES[locale]
  const base = subject === 'english'
    ? `You are an expert question writer for school assessments of ${language} as the child's main school language.
Your task is to generate ${language} comprehension and language questions, at the level taught in schools where ${language} is the language of instruction.
Focus areas rotate among: reading comprehension, grammar, spelling, punctuation, and vocabulary.
Every question must have exactly one correct answer that any qualified teacher of ${language} would agree on.

LANGUAGE RULES — follow these without exception:
- Test exactly ONE rule per question. Never write a sentence with several errors and ask the student to find them all.
- Never test English, and never translate an English grammar point that does not exist in ${language}.
${LANGUAGE_RULES[locale]}
- For spelling, exactly one option contains the misspelling (or exactly one is correct, if the question asks for the correct form). Check every word in every option.`
    : SUBJECT_PROMPTS[subject]
  return `${base}

OUTPUT LANGUAGE — this overrides everything above:
- Write question_text, every option and the explanation entirely in ${language}, in natural wording for a child of the given age. Do not translate word for word from English.
- Word puzzles, letter codes and alphabet sequences must use the words and the alphabet or characters of ${language}. Never rely on English wordplay or English spelling.
- Use names, places, foods and currencies that feel familiar to children who speak ${language}. Use metric units.
- Write numbers with the digits 0-9. Use the decimal separator taught in schools in that language.`
}

export async function withOverloadRetry<T>(fn: () => Promise<T>, maxRetries = 3): Promise<T> {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn()
    } catch (err) {
      const isOverloaded =
        err instanceof Error &&
        (err.message.includes('overloaded') || err.message.includes('529'))
      if (isOverloaded && attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt))
        continue
      }
      throw err
    }
  }
  throw new Error('unreachable')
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

// A straight double quote would end a JSON field early, so each language gets marks that
// cannot be confused with it. Turkish and Chinese are converted to their usual marks below.
const QUOTES: Record<AssessmentLocale, string> = {
  en: "single quotes ('like this')", tr: '«like this»', fr: '« like this »', es: '«like this»',
  ar: '«like this»', ru: '«like this»', zh: '「like this」',
}
const usualQuotes = (s: string, locale: AssessmentLocale) =>
  locale === 'tr' ? s.replace(/«\s*/g, '“').replace(/\s*»/g, '”') : locale === 'zh' ? s.replace(/「/g, '“').replace(/」/g, '”') : s

const looksCutOff = (s: string) =>
  !/[?.!:_)\]…”»’'"؟。？！：）」》]$/u.test(s) || (s.match(/[«“„「]/g)?.length ?? 0) !== (s.match(/[»”」]/g)?.length ?? 0)

async function attemptGenerate(
  subject: Subject,
  age: number,
  difficulty: DifficultyLevel,
  topic: string,
  usedQuestionTexts: string[],
  locale: AssessmentLocale
): Promise<Omit<Question, 'id' | 'created_at'>> {
  const avoidSection = usedQuestionTexts.length > 0
    ? `\nDo NOT generate any of these questions (already used in this assessment):\n${usedQuestionTexts.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n`
    : ''

  const prompt = `Student age: ${age} years old (${getAgeDescriptor(age)})
Difficulty: ${difficulty}/10 — ${getDifficultyDescriptor(difficulty)}
Topic: ${topic.replace(/_/g, ' ')}
${avoidSection}
Generate ONE multiple-choice question with exactly 4 options. The question must be:
- Age-appropriate for a ${age}-year-old
- At difficulty level ${difficulty}/10
- Clearly worded with one unambiguously correct answer
- 4 options with distinct, non-overlapping answer texts (no duplicates)
- Plausible distractors (wrong answers that test understanding, but are clearly incorrect)

For Non-Verbal Reasoning: describe shapes/patterns using clear text (e.g., "circle, square, triangle, circle, square, ___")

Before answering, verify:
- Exactly one option is correct — not zero, not two.
- Each wrong option is clearly incorrect and cannot be reasonably argued as right.
${isTranslated(locale)
  ? `- Everything a child reads is in ${LANGUAGE_NAMES[locale]}, with no English words left in it.\n- For grammar, spelling and punctuation: the question tests exactly ONE rule of ${LANGUAGE_NAMES[locale]} and the correct option is unchallengeable.`
  : `- For English grammar: the question tests exactly ONE grammatical rule; no sentence in any option contains more than one deliberate error; the correct option is unchallengeable.\n- For English spelling: every word in every option is checked against British English; exactly one option has a misspelling and the other three are fully correct.`}
- For maths: recheck your arithmetic end-to-end; for number theory verify the setup produces a positive integer solution before finalising; confirm no constraint contradicts another.
- For verbal reasoning: confirm the relationship holds for the correct pair and fails for all distractors.
- For non-verbal reasoning: confirm the pattern has exactly one valid completion.

Fields:
- question_text: the complete question, ending in a question mark, full stop, colon or blank (___). Never list the answer options in it.
- working: solve your own question in one or two short sentences and confirm that only one answer is right.
- correct_answer, wrong_answer_1 to wrong_answer_3: the answer text only, with no letters, notes or hints.
- explanation: for the child, 2-3 sentences. Why the correct answer is right and what goes wrong in the others. Quote the answers themselves; the child sees them in a random order, so never mention an option letter or number.
Inside any field, write every quotation with ${QUOTES[locale]} and never with the straight double quote character (U+0022).`

  const message = await withOverloadRetry(() =>
    client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      // Arabic, Russian and Turkish text needs more tokens than English.
      max_tokens: isTranslated(locale) ? 2048 : 1024,
      system: systemPrompt(subject, locale),
      messages: [{ role: 'user', content: prompt }],
      output_config: { format: { type: 'json_schema', schema: QUESTION_SCHEMA } },
    })
  )

  const content = message.content[0]
  if (content.type !== 'text') throw new Error('Unexpected response type from Claude')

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

  if (!isInLanguage([parsed.question_text, ...parsed.options.map((o) => o.text)].join('\n'), locale)) throw new Error(`Question is not in the requested language (${locale})`)

  // Shuffle options so correct answer lands in a random position
  const { options, correct_answer } = shuffleOptions(parsed.options, 'A')

  return {
    subject,
    // The requested key, never the model's wording: scores and translated labels depend on it.
    topic,
    difficulty,
    age_min: Math.max(7, age - 1),
    age_max: Math.min(16, age + 1),
    question_text: parsed.question_text,
    options,
    correct_answer,
    explanation: parsed.explanation,
  }
}

export async function generateQuestion(
  subject: Subject,
  age: number,
  difficulty: DifficultyLevel,
  usedTopics: string[] = [],
  usedQuestionTexts: string[] = [],
  locale: AssessmentLocale = 'en'
): Promise<Omit<Question, 'id' | 'created_at'>> {
  const topics = SUBJECT_TOPICS[subject]
  const availableTopics = topics.filter((t) => !usedTopics.includes(t))
  const topic = availableTopics.length > 0
    ? availableTopics[Math.floor(Math.random() * availableTopics.length)]
    : topics[Math.floor(Math.random() * topics.length)]

  // Retry up to 4 times — covers parse errors, shuffle errors, and duplicate questions
  let lastError: unknown
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const result = await attemptGenerate(subject, age, difficulty, topic, usedQuestionTexts, locale)
      const isDuplicate = usedQuestionTexts.some(
        (t) => t.toLowerCase().trim() === result.question_text.toLowerCase().trim()
      )
      if (!isDuplicate) return result
    } catch (err) {
      lastError = err
      // Short pause before retry to avoid hammering the API
      await new Promise((r) => setTimeout(r, 500 * (attempt + 1)))
    }
  }

  // Final attempt without the used-texts constraint
  void lastError
  return attemptGenerate(subject, age, difficulty, topic, [], locale)
}
