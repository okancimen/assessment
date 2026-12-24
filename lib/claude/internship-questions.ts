import { anthropic } from './client'
import { jsonrepair } from 'jsonrepair'
import { withOverloadRetry } from './questions'
import { LANGUAGE_NAMES, isInLanguage, isTranslated } from './language'
import { QUESTION_FORMAT, QUOTES, readQuestion } from './question-format'
import { ageOf, INTEREST_ORDER } from './internship-shared'
import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'
import {
  InternshipTrack,
  InternshipSubject,
  INTERNSHIP_TRACKS,
  QuestionOption,
} from '@/types'

const APTITUDE_VERBAL_PROMPT = `You are an expert question writer for standardised aptitude assessments.
Your task is to generate Verbal Reasoning questions for a 16-year-old internship applicant.
Focus areas: word analogies (A:B::C:?), odd-one-out, word sequences, logical deduction, classification.
Every question must have exactly one defensible correct answer. Distractors must be clearly wrong.`

const APTITUDE_VERBAL_UNIVERSITY_PROMPT = `You are an expert question writer for graduate-level aptitude assessments.
Your task is to generate Verbal Reasoning questions for a first-year university student applying for a competitive fellowship.
Focus areas: critical reading comprehension (short passages with inference questions), complex analogies, logical deduction chains,
argument analysis (identifying assumptions, conclusions, weaknesses), vocabulary in academic context.
Difficulty should match A-level / first-year undergraduate standard. Every question must have one defensible correct answer.`

const APTITUDE_MATH_PROMPT = `You are an expert question writer for standardised aptitude assessments.
Your task is to generate Numerical Reasoning questions for a 16-year-old internship applicant.
Focus areas: percentages, ratios, basic algebra, number sequences, data interpretation from simple tables.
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
- Do not use markdown tables in question_text. Present data inline (e.g. "A costs £12, B costs £18, C costs £9") or in a short numbered list.`

const APTITUDE_MATH_UNIVERSITY_PROMPT = `You are an expert question writer for graduate-level aptitude assessments.
Your task is to generate Numerical Reasoning questions for a university student applying for a competitive fellowship.
Focus areas: multi-step data interpretation (tables, charts, growth rates), compound percentages, index numbers,
probability and expected value, basic statistics (standard deviation concept, correlation vs causation),
financial ratios (ROI, margin, break-even), interpreting regression output at a conceptual level.
Difficulty should match A-level / first-year undergraduate standard. Every question must have one numerically correct answer.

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
- Do not use markdown tables in question_text. Present data inline or in a short numbered list.`

const SOFT_SKILLS_PROMPT = `You are an expert HR assessment designer writing Situational Judgement Test (SJT) questions.
Each question describes a realistic workplace scenario for a high school internship applicant.
Scenarios include: missing a deadline, a team conflict, receiving unclear instructions, handling a client complaint, taking initiative.
Exactly one option must be what a professional HR manager would unanimously select as best practice.
The other three options must be clearly suboptimal — explain in the explanation why each is wrong.`

const SOFT_SKILLS_UNIVERSITY_PROMPT = `You are an expert HR assessment designer writing Situational Judgement Test (SJT) questions.
Each question describes a realistic professional scenario for a university student entering a competitive fellowship programme.
Scenarios include: presenting ambiguous analysis to a senior stakeholder, managing competing project deadlines,
handling ethical dilemmas in data use, navigating cross-functional team disagreements, communicating failure upward,
deciding when to escalate vs. solve independently, balancing speed with rigour.
Exactly one option must be what a seasoned professional mentor would unanimously select as best practice.
The other three options must be clearly suboptimal — explain in the explanation why each is wrong.`

const INTEREST_PROFILE_PROMPT = `You are an expert careers assessor writing interest-mapping questions.
Each question presents four work-related activities or preferences — one for each internship track.
The four options must map to: Technology (tech), Business (business), Data Analytics (data_analytics), Digital Marketing (digital_marketing).
Questions should be engaging preference choices a 16-year-old can relate to, with no obviously "right" answer.
The options must always appear in THIS EXACT ORDER: A=tech, B=business, C=data_analytics, D=digital_marketing.
Do NOT shuffle the options. Set correct_answer to whichever option requires the most analytical or systematic thinking.`

const INTEREST_PROFILE_UNIVERSITY_PROMPT = `You are an expert careers assessor writing interest-mapping questions for university students.
Each question presents four work-related activities or preferences — one for each fellowship track.
The four options must map to: AI & Software Engineering (tech), Business Development (business), Data Analytics (data_analytics), Digital Growth (digital_marketing).
Questions should reflect university-level professional preferences — project types, tools, problem-solving styles — with no obviously "right" answer.
The options must always appear in THIS EXACT ORDER: A=tech, B=business, C=data_analytics, D=digital_marketing.
Do NOT shuffle the options. Set correct_answer to whichever option requires the most analytical or systematic thinking.`

const DOMAIN_PROMPTS: Record<InternshipTrack, string> = {
  tech: `You are an expert question writer for technology internship aptitude tests.
Your task is to generate Domain Knowledge questions for a 16-year-old Technology internship applicant.
Focus areas rotate among: basic coding logic (reading simple pseudocode/flowcharts), algorithm thinking (sorting, searching concepts),
common software tools and concepts (version control, databases, APIs at a conceptual level), debugging reasoning, binary/data basics.
Questions should test applied thinking, not memorisation of syntax. Every question must have one unambiguous correct answer.`,

  business: `You are an expert question writer for business internship aptitude tests.
Your task is to generate Domain Knowledge questions for a 16-year-old Business internship applicant.
Focus areas rotate among: market analysis concepts (supply/demand, competition), basic financial literacy (profit, revenue, cost, margin),
business case reasoning (identifying the best strategy from a scenario), reading a simple business chart or table,
professional communication concepts. Every question must have one unambiguous correct answer.`,

  data_analytics: `You are an expert question writer for data analytics internship aptitude tests.
Your task is to generate Domain Knowledge questions for a 16-year-old Data Analytics internship applicant.
Focus areas rotate among: reading and interpreting charts/graphs (bar, line, scatter, pie),
basic statistics (mean, median, mode, range, percentages, identifying outliers),
identifying trends and anomalies in data sets, basic spreadsheet logic (SUM/AVERAGE/COUNT concepts, filtering),
choosing the right chart type for a given data set, data-driven conclusions (which statement does the data support?),
simple probability, identifying research bias or flawed methodology.
Questions should present concrete data scenarios. Every question must have one unambiguous correct answer.`,

  digital_marketing: `You are an expert question writer for digital marketing internship aptitude tests.
Your task is to generate Domain Knowledge questions for a 16-year-old Digital Marketing internship applicant.
Focus areas rotate among: SEO basics (keywords, meta descriptions, backlinks at a conceptual level),
social media metrics (reach, engagement rate, impressions, follower growth), content strategy concepts
(target audience, content calendar, brand voice), analytics KPIs (CTR, conversion rate, bounce rate, CPM),
identifying the right platform for a marketing objective. Every question must have one unambiguous correct answer.`,
}

const DOMAIN_PROMPTS_UNIVERSITY: Record<InternshipTrack, string> = {
  tech: `You are an expert question writer for competitive technology fellowship assessments targeting university students.
Your task is to generate Domain Knowledge questions for an AI & Software Engineering fellowship applicant.
Focus areas rotate among: object-oriented and functional programming concepts, time/space complexity (Big-O intuition),
system design trade-offs (monolith vs microservices, SQL vs NoSQL at a conceptual level), REST API design principles,
machine learning fundamentals (supervised vs unsupervised, overfitting, evaluation metrics), cloud computing basics,
reading and reasoning about code snippets (Python/JavaScript). Difficulty: first-year undergrad to advanced level.
Every question must have one unambiguous correct answer.`,

  business: `You are an expert question writer for competitive business fellowship assessments targeting university students.
Your task is to generate Domain Knowledge questions for a Business Development & Tech Research fellowship applicant.
Focus areas rotate among: Porter's Five Forces and competitive strategy frameworks, financial statement interpretation
(income statement, balance sheet ratios), startup metrics (CAC, LTV, churn, runway), market sizing (Fermi estimation),
M&A concepts, venture capital basics, reading a case study excerpt and identifying the central strategic problem,
stakeholder analysis. Difficulty: first-year undergrad to advanced level.
Every question must have one unambiguous correct answer.`,

  data_analytics: `You are an expert question writer for competitive data analytics fellowship assessments targeting university students.
Your task is to generate Domain Knowledge questions for a Data Analytics & Engineering fellowship applicant.
Focus areas rotate among: SQL query reasoning (SELECT, JOIN, GROUP BY, subqueries — conceptual level),
statistical inference (hypothesis testing, p-value interpretation, confidence intervals at a conceptual level),
data pipeline concepts (ETL, data warehouses, streaming vs batch), A/B testing design and analysis,
regression interpretation (coefficients, R², residuals), common BI tool concepts (dashboards, KPIs),
data quality and cleaning strategies. Difficulty: first-year undergrad to advanced level.
Every question must have one unambiguous correct answer.`,

  digital_marketing: `You are an expert question writer for competitive digital marketing fellowship assessments targeting university students.
Your task is to generate Domain Knowledge questions for a Digital Growth & Marketing fellowship applicant.
Focus areas rotate among: growth hacking frameworks (AARRR funnel, cohort analysis), advanced analytics
(multi-touch attribution models, incrementality testing), programmatic advertising mechanics (RTB, DSP, SSP),
SEO technical concepts (crawl budget, Core Web Vitals, structured data), email deliverability and lifecycle marketing,
marketing mix modelling concepts, privacy changes (cookieless attribution, GA4 vs UA, first-party data strategy).
Difficulty: first-year undergrad to advanced level. Every question must have one unambiguous correct answer.`,
}

export interface InternshipQuestion {
  question_text: string
  options: QuestionOption[]
  correct_answer: string
  explanation: string
  topic: string
  subject: InternshipSubject
  difficulty: number
  track_map?: Record<string, InternshipTrack>  // only for interest_profile
}

async function generateInterestQuestion(usedTexts: string[], usedOptions: string[][] = [], isUniversity = false): Promise<InternshipQuestion> {
  const avoidSection = usedTexts.length > 0
    ? `\nDo NOT generate any of these questions (already used):\n${usedTexts.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n`
    : ''

  const usedActivities = usedOptions.flat()
  const avoidActivities = usedActivities.length > 0
    ? `\nAvoid activities similar to these already-used options (each maps to a track — generate distinctly different scenarios):\n${usedActivities.map((a) => `- ${a}`).join('\n')}\n`
    : ''

  const prompt = `${avoidSection}${avoidActivities}
Generate ONE interest-mapping question with exactly 4 options.
Option A must map to Technology, B to Business, C to Data Analytics, D to Digital Marketing.
Keep the options in this exact order — do not reorder them.
Set correct_answer to whichever option requires the most systematic or analytical thinking.

Before writing the JSON, verify:
- All four options are genuinely distinct work activities or preferences.
- The order is A=tech, B=business, C=data_analytics, D=digital_marketing exactly.
- No option is obviously "wrong" — these are preference questions, not knowledge questions.

Respond with ONLY valid JSON, no markdown fences:
{
  "question_text": "Which of the following tasks would you find most interesting to do during an internship?",
  "options": [
    {"id": "A", "text": "tech-oriented activity"},
    {"id": "B", "text": "business-oriented activity"},
    {"id": "C", "text": "data-analytics-oriented activity"},
    {"id": "D", "text": "digital-marketing-oriented activity"}
  ],
  "correct_answer": "A",
  "explanation": "Brief note on why each option maps to its track",
  "topic": "work_preferences"
}`

  const message = await withOverloadRetry(() =>
    anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 800,
      system: isUniversity ? INTEREST_PROFILE_UNIVERSITY_PROMPT : INTEREST_PROFILE_PROMPT,
      messages: [{ role: 'user', content: prompt }],
    })
  )

  const content = message.content[0]
  if (content.type !== 'text') throw new Error('Unexpected response type')

  let jsonText = content.text.trim()
  if (jsonText.startsWith('```')) jsonText = jsonText.replace(/^```(?:json)?\s*/, '').replace(/\s*```$/, '')
  const match = jsonText.match(/\{[\s\S]*\}/)
  if (!match) throw new Error('No JSON in interest question response')

  const parsed = JSON.parse(jsonrepair(match[0]))

  if (!parsed.correct_answer) throw new Error('correct_answer null in interest question response')

  const fixOp = (s: string) => s
    .replace(/&divide;/gi, '÷').replace(/&times;/gi, '×')
    .replace(/&minus;/gi, '−').replace(/&le;/gi, '≤').replace(/&ge;/gi, '≥')
    .replace(/\\div\b/g, '÷').replace(/\\times\b/g, '×')
  if (typeof parsed.question_text === 'string') parsed.question_text = fixOp(parsed.question_text)
  if (Array.isArray(parsed.options)) {
    parsed.options = parsed.options.map((o: QuestionOption) => ({ ...o, text: fixOp(o.text) }))
  }

  // Fixed track map: A=tech, B=business, C=data_analytics, D=digital_marketing
  const track_map: Record<string, InternshipTrack> = {
    A: 'tech', B: 'business', C: 'data_analytics', D: 'digital_marketing',
  }

  return {
    question_text: parsed.question_text,
    options: parsed.options as QuestionOption[],
    correct_answer: parsed.correct_answer,
    explanation: JSON.stringify({ track_map, text: parsed.explanation }),
    topic: parsed.topic || 'work_preferences',
    subject: 'interest_profile',
    difficulty: 5,
    track_map,
  }
}

// ── Other languages ───────────────────────────────────────────────────────────
// Questions are written directly in the test's language, not translated. The reply has a
// guaranteed shape and is checked in lib/claude/question-format.ts. English is unchanged.

function languageRules(locale: AssessmentLocale): string {
  const language = LANGUAGE_NAMES[locale]
  return `

OUTPUT LANGUAGE — this overrides everything above:
- Write everything the student reads in ${language}, in natural wording. Do not translate word for word from English.
- Word puzzles must use the words and characters of ${language}. Never rely on English wordplay, and never test English.
- Technical terms that professionals who speak ${language} use in English (such as SQL, API, SEO, CTR) and code may stay in their original form.
- Use names, places and currencies that feel familiar to readers of ${language}. Write numbers with the digits 0-9, with the decimal separator used in that language.
- Address the student in a friendly, respectful way that suits a workplace test.`
}

const avoid = (texts: string[]) => texts.length > 0
  ? `\nDo NOT write any of these again (already used in this test):\n${texts.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n`
  : ''

/** Tries again after a faulty reply. The last error is passed on. */
async function withAttempts<T>(run: () => Promise<T>): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await run()
    } catch (err) {
      if (attempt === 3) throw err
      await new Promise((r) => setTimeout(r, 500 * (attempt + 1)))
    }
  }
}

async function generateTranslated(opts: {
  subject: InternshipSubject; difficulty: number; usedTexts: string[]; isUniversity: boolean
  locale: AssessmentLocale; systemPrompt: string; topicHint: string
}): Promise<InternshipQuestion> {
  const { subject, difficulty, usedTexts, locale } = opts
  const prompt = `Difficulty: ${difficulty}/10 (1=very easy, 10=very challenging)
Topic area: ${opts.topicHint}
${avoid(usedTexts)}
Write ONE multiple-choice question in ${LANGUAGE_NAMES[locale]} for ${ageOf(opts.isUniversity)}, with one right answer and three clearly wrong ones. All four answers must be different.

Before answering, verify:
- Exactly one answer is correct, and no wrong answer can reasonably be argued as right.
- For numerical questions: recheck the arithmetic from start to end.
- For workplace situations: the correct answer is what every experienced HR professional would call best practice.
- For domain questions: the correct fact is verifiable and uncontroversial.

Fields:
- question_text: the complete question, ending in a question mark, full stop, colon or blank (___). Never list the answers in it.
- working: solve your own question in one or two short sentences and confirm that only one answer is right.
- correct_answer, wrong_answer_1 to wrong_answer_3: the answer text only, with no letters, notes or hints.
- explanation: 2-3 sentences. Why the correct answer is right and what is wrong with the others. The student sees the answers in a random order, so never mention an answer's letter or number.
Inside any field, write every quotation with ${QUOTES[locale]} and never with the straight double quote character (U+0022).`

  // Questions about code or marketing tools can contain more Latin letters than local ones.
  const mentionsLanguage = (text: string) => isInLanguage(text.replace(/[A-Za-z][\w.()*='-]*/g, ' '), locale)

  return withAttempts(async () => {
    const message = await withOverloadRetry(() =>
      anthropic.messages.create({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 2048,
        system: opts.systemPrompt + languageRules(locale),
        messages: [{ role: 'user', content: prompt }],
        output_config: { format: QUESTION_FORMAT },
      })
    )
    const isDomain = subject.startsWith('domain_')
    const hasOwnScript = locale === 'ar' || locale === 'ru' || locale === 'zh'
    const question = readQuestion(message, locale, isDomain && hasOwnScript ? mentionsLanguage : undefined)
    if (usedTexts.includes(question.question_text)) throw new Error('Question was already used')
    return { ...question, topic: subject, subject, difficulty }
  })
}

const INTEREST_FORMAT = {
  type: 'json_schema' as const,
  schema: {
    type: 'object',
    properties: Object.fromEntries(['question_text', ...INTEREST_ORDER].map((k) => [k, { type: 'string' }])),
    required: ['question_text', ...INTEREST_ORDER],
    additionalProperties: false,
  },
}

async function generateTranslatedInterest(
  locale: AssessmentLocale, usedTexts: string[], usedOptions: string[][], isUniversity: boolean
): Promise<InternshipQuestion> {
  const language = LANGUAGE_NAMES[locale]
  const prompt = `${avoid(usedTexts)}${avoid(usedOptions.flat())}
Write ONE question in ${language} that asks which of four work activities the student would enjoy most, for ${ageOf(isUniversity)}.
This is about preferences. No activity may look better, easier or more correct than the others.

Fields:
- question_text: the question, ending in a question mark. Never list the activities in it.
- tech: a technology activity.
- business: a business activity.
- data_analytics: a data analytics activity.
- digital_marketing: a digital marketing activity.
Each activity is one short phrase of similar length, with no letters and without naming the career area.
Inside any field, write every quotation with ${QUOTES[locale]} and never with the straight double quote character (U+0022).`

  return withAttempts(async () => {
    const message = await withOverloadRetry(() =>
      anthropic.messages.create({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 1024,
        system: `You are an expert careers assessor writing interest-mapping questions for students.${languageRules(locale)}`,
        messages: [{ role: 'user', content: prompt }],
        output_config: { format: INTEREST_FORMAT },
      })
    )
    const content = message.content[0]
    if (content?.type !== 'text' || message.stop_reason !== 'end_turn') throw new Error('Interest question is incomplete')
    const raw = JSON.parse(content.text) as Record<string, string>
    const options = INTEREST_ORDER.map((t, i): QuestionOption => ({ id: 'ABCD'[i] as QuestionOption['id'], text: raw[t].trim() }))
    const question_text = raw.question_text.trim()
    if (!question_text || options.some((o) => !o.text) || new Set(options.map((o) => o.text)).size < 4) throw new Error('Interest question has empty or repeated text')
    if (!isInLanguage([question_text, ...options.map((o) => o.text)].join('\n'), locale)) throw new Error(`Question is not in the requested language (${locale})`)
    // The order is fixed: the answer letter decides which career area is counted.
    const track_map = Object.fromEntries(INTEREST_ORDER.map((t, i) => ['ABCD'[i], t]))
    return {
      question_text, options, correct_answer: 'C', explanation: JSON.stringify({ track_map, text: '' }),
      topic: 'work_preferences', subject: 'interest_profile' as const, difficulty: 5, track_map,
    }
  })
}

export async function generateInternshipQuestion(
  subject: InternshipSubject,
  track: InternshipTrack,
  difficulty: number,
  usedTexts: string[] = [],
  usedInterestOptions: string[][] = [],
  isUniversity = false,
  locale: AssessmentLocale = 'en'
): Promise<InternshipQuestion> {
  if (subject === 'interest_profile') {
    if (isTranslated(locale)) return generateTranslatedInterest(locale, usedTexts, usedInterestOptions, isUniversity)
    return generateInterestQuestion(usedTexts, usedInterestOptions, isUniversity)
  }

  let systemPrompt: string
  let topicHint: string

  if (subject === 'aptitude_verbal') {
    systemPrompt = isUniversity ? APTITUDE_VERBAL_UNIVERSITY_PROMPT : APTITUDE_VERBAL_PROMPT
    topicHint = isUniversity
      ? 'verbal reasoning — critical reading, complex analogies, argument analysis, or logical deduction'
      : 'verbal reasoning — analogies, classification, sequences, or logic'
  } else if (subject === 'aptitude_math') {
    systemPrompt = isUniversity ? APTITUDE_MATH_UNIVERSITY_PROMPT : APTITUDE_MATH_PROMPT
    topicHint = isUniversity
      ? 'numerical reasoning — data interpretation, compound percentages, statistics, or financial ratios'
      : 'numerical reasoning — percentages, ratios, sequences, or data tables'
  } else if (subject === 'soft_skills') {
    systemPrompt = isUniversity ? SOFT_SKILLS_UNIVERSITY_PROMPT : SOFT_SKILLS_PROMPT
    topicHint = isUniversity
      ? 'professional scenario — stakeholder communication, ethical dilemma, competing priorities, or escalation judgment'
      : 'workplace scenario — deadline, conflict, instructions, initiative, or client handling'
  } else {
    systemPrompt = isUniversity ? DOMAIN_PROMPTS_UNIVERSITY[track] : DOMAIN_PROMPTS[track]
    topicHint = isUniversity
      ? `advanced domain knowledge for ${track.replace('_', ' ')} fellowship`
      : `domain knowledge for ${track.replace('_', ' ')} internship`
  }

  if (isTranslated(locale)) {
    return generateTranslated({ subject, difficulty, usedTexts, isUniversity, locale, systemPrompt, topicHint })
  }

  const avoidSection = usedTexts.length > 0
    ? `\nDo NOT generate any of these questions (already used):\n${usedTexts.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n`
    : ''

  const audience = isUniversity ? 'a first/second-year university student fellowship applicant' : 'a 16-year-old internship applicant'
  const prompt = `Difficulty: ${difficulty}/10
Topic area: ${topicHint}
${avoidSection}
Generate ONE multiple-choice question with exactly 4 options. The question must be:
- Clear and concise, appropriate for ${audience}
- At difficulty level ${difficulty}/10 (1=very easy, 10=very challenging)
- Unambiguously correct — one right answer, three clearly wrong distractors
- 4 options with distinct, non-overlapping answer texts (no duplicates)

Before writing the JSON, verify:
- Exactly one option is correct — not zero, not two.
- Each wrong option is clearly incorrect and cannot be reasonably argued as right.
- For numerical questions: recheck your arithmetic end-to-end and confirm the answer is a positive integer or clean decimal.
- For soft skills: exactly one option is what every HR professional would agree is best practice.
- For domain questions: the correct fact is verifiable and uncontroversial.

Respond with ONLY valid JSON, no markdown fences, no extra text:
{
  "question_text": "The question text here",
  "options": [
    {"id": "A", "text": "First option"},
    {"id": "B", "text": "Second option"},
    {"id": "C", "text": "Third option"},
    {"id": "D", "text": "Fourth option"}
  ],
  "correct_answer": "A",
  "explanation": "Why this is correct and why each other option is wrong",
  "topic": "short_topic_slug"
}`

  let message
  let match: RegExpMatchArray | null = null
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      message = await withOverloadRetry(() =>
        anthropic.messages.create({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 1024,
          system: systemPrompt,
          messages: [{ role: 'user', content: prompt }],
        })
      )
      const content = message.content[0]
      if (content.type !== 'text') throw new Error('Unexpected response type')
      let jsonText = content.text.trim()
      if (jsonText.startsWith('```')) jsonText = jsonText.replace(/^```(?:json)?\s*/, '').replace(/\s*```$/, '')
      match = jsonText.match(/\{[\s\S]*\}/)
      if (!match) throw new Error('No JSON in internship question response')
      break
    } catch (err) {
      if (attempt === 2) throw err
      await new Promise((r) => setTimeout(r, 500 * (attempt + 1)))
    }
  }
  if (!match) throw new Error('Failed to generate question after retries')

  const parsed = JSON.parse(jsonrepair(match[0]))

  if (!parsed.correct_answer) throw new Error('correct_answer null in Claude response')

  // Normalise math operator encodings
  const fixOperators = (s: string) => s
    .replace(/&divide;/gi, '÷').replace(/&times;/gi, '×')
    .replace(/&minus;/gi, '−').replace(/&plus;/gi, '+')
    .replace(/&le;/gi, '≤').replace(/&ge;/gi, '≥')
    .replace(/&ne;/gi, '≠').replace(/&pi;/gi, 'π')
    .replace(/\\div\b/g, '÷').replace(/\\times\b/g, '×')
    .replace(/\\leq\b/g, '≤').replace(/\\geq\b/g, '≥')
    .replace(/\\neq\b/g, '≠').replace(/\\pi\b/g, 'π')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
  if (typeof parsed.question_text === 'string') parsed.question_text = fixOperators(parsed.question_text)
  if (Array.isArray(parsed.options)) {
    parsed.options = parsed.options.map((o: QuestionOption) => ({ ...o, text: fixOperators(o.text) }))
  }

  // Validate no duplicate option texts
  const texts = (parsed.options as QuestionOption[]).map((o) => o.text.toLowerCase().trim())
  if (new Set(texts).size < parsed.options.length) throw new Error('Duplicate option texts')

  // Shuffle options using reference equality to avoid text-encoding mismatches
  const opts = parsed.options as QuestionOption[]
  const correctOpt = opts.find((o: QuestionOption) => o.id === parsed.correct_answer)
  const ids = ['A', 'B', 'C', 'D']
  let reindexed: QuestionOption[]
  let newCorrectId: string
  if (!correctOpt) {
    reindexed = opts.map((o, i) => ({ id: ids[i], text: o.text }))
    newCorrectId = parsed.correct_answer
  } else {
    const shuffled = [...opts].sort(() => Math.random() - 0.5)
    newCorrectId = ''
    reindexed = shuffled.map((opt, i) => {
      const id = ids[i]
      if (opt === correctOpt) newCorrectId = id
      return { id, text: opt.text }
    })
    if (!newCorrectId) {
      reindexed = opts.map((o, i) => ({ id: ids[i], text: o.text }))
      newCorrectId = ids[opts.indexOf(correctOpt)]
    }
  }

  return {
    question_text: parsed.question_text,
    options: reindexed,
    correct_answer: newCorrectId,
    explanation: parsed.explanation ?? '',
    topic: parsed.topic || 'general',
    subject,
    difficulty,
  }
}

export function extractTrackFromInterestAnswer(
  selectedAnswer: string,
  explanation: string
): InternshipTrack | null {
  try {
    const parsed = JSON.parse(explanation)
    const trackMap: Record<string, InternshipTrack> = parsed.track_map
    return trackMap[selectedAnswer] ?? null
  } catch {
    // Fallback: fixed order A=tech B=business C=data_analytics D=digital_marketing
    const fallback: Record<string, InternshipTrack> = {
      A: 'tech', B: 'business', C: 'data_analytics', D: 'digital_marketing',
    }
    return fallback[selectedAnswer] ?? null
  }
}

export function computeTrackFit(
  trackCounts: Record<string, number>,
  totalQuestions: number
): Record<InternshipTrack, number> {
  const fit = {} as Record<InternshipTrack, number>
  for (const track of INTERNSHIP_TRACKS) {
    fit[track] = totalQuestions > 0
      ? Math.round(((trackCounts[track] ?? 0) / totalQuestions) * 100)
      : 0
  }
  return fit
}
