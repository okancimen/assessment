import type { InternshipQuestion } from '@/lib/claude/internship-questions'
import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'
import { FIRST_QUESTIONS_I18N } from './internship-first-questions-i18n'

interface ReadyQuestion {
  topic: string
  question: string
  /** The first answer is the correct one. */
  answers: [string, string, string, string]
  explanation: string
}

/** Every internship test opens with verbal reasoning at this level (see the two apply routes). */
export const FIRST_QUESTION_DIFFICULTY = 5

const SCHOOL: ReadyQuestion[] = [
  {
    topic: 'analogies',
    question: 'Author is to novel as composer is to:',
    answers: ['Symphony', 'Orchestra', 'Piano', 'Audience'],
    explanation: 'An author creates a novel, and a composer creates a symphony. An orchestra performs music, a piano is an instrument and an audience listens.',
  },
  {
    topic: 'analogies',
    question: 'Thermometer is to temperature as scales are to:',
    answers: ['Weight', 'Kitchen', 'Balance', 'Metal'],
    explanation: 'A thermometer measures temperature, and scales measure weight. The other words are linked to scales but are not what scales measure.',
  },
  {
    topic: 'odd_one_out',
    question: 'Which word does not belong with the other three?',
    answers: ['Hammer', 'Oak', 'Birch', 'Maple'],
    explanation: 'Oak, birch and maple are all types of tree. A hammer is a tool.',
  },
  {
    topic: 'logical_deduction',
    question: 'All the interns at a company attend the Monday meeting. Priya is an intern at the company. Which statement must be true?',
    answers: [
      'Priya attends the Monday meeting.',
      'Everyone at the Monday meeting is an intern.',
      'Priya runs the Monday meeting.',
      'Only interns work on Mondays.',
    ],
    explanation: 'Every intern attends, and Priya is an intern, so Priya attends. The facts do not say that only interns attend, who runs the meeting, or who else works on Mondays.',
  },
  {
    topic: 'logical_deduction',
    question: 'Sam finished the task before Leo. Maya finished after Leo. Who finished first?',
    answers: ['Sam', 'Leo', 'Maya', 'It is impossible to tell'],
    explanation: 'Sam finished before Leo, and Leo finished before Maya, so the order is Sam, Leo, Maya.',
  },
  {
    topic: 'vocabulary',
    question: 'Which word is closest in meaning to "concise"?',
    answers: ['Brief', 'Careful', 'Polite', 'Complicated'],
    explanation: 'Concise means giving information clearly in few words, so "brief" is closest. The other words describe different qualities.',
  },
  {
    topic: 'logical_deduction',
    question: 'If the office printer is broken, reports are sent by email. Today, no reports were sent by email. What can you conclude?',
    answers: [
      'The printer is not broken today.',
      'The printer is broken today.',
      'No reports were written today.',
      'Reports are never sent by email.',
    ],
    explanation: 'A broken printer always leads to reports being emailed. None were emailed, so the printer cannot be broken. The facts do not tell us whether any reports were written.',
  },
  {
    topic: 'analogies',
    question: 'Drought is to water as famine is to:',
    answers: ['Food', 'Desert', 'Farmer', 'Weather'],
    explanation: 'A drought is a severe shortage of water, and a famine is a severe shortage of food.',
  },
]

const UNIVERSITY: ReadyQuestion[] = [
  {
    topic: 'argument_analysis',
    question: 'A company says: "Sales rose after we redesigned our website, so the redesign caused the increase." Which fact would most weaken this argument?',
    answers: [
      'The company halved its prices in the same week as the redesign.',
      'The redesign took three months to complete.',
      'Some customers said they liked the new website.',
      'The company plans another redesign next year.',
    ],
    explanation: 'A large price cut at the same time gives another likely cause for the increase. The project length and future plans say nothing about the cause, and positive comments would support the argument.',
  },
  {
    topic: 'argument_analysis',
    question: '"We should hire Dana, because Dana has the most years of experience of all the candidates." What does this argument assume?',
    answers: [
      'Years of experience are a good guide to who will do the job best.',
      'Dana is the only candidate with any experience.',
      'The other candidates have refused the job.',
      'Dana has worked at the company before.',
    ],
    explanation: 'The conclusion only follows if longer experience means a better hire. The argument does not depend on any of the other statements.',
  },
  {
    topic: 'logical_deduction',
    question: 'No project that misses its deadline receives a bonus. Project Alder received a bonus. Which statement must be true?',
    answers: [
      'Project Alder did not miss its deadline.',
      'Every project that meets its deadline receives a bonus.',
      'Project Alder was the only project to receive a bonus.',
      'Project Alder finished well ahead of its deadline.',
    ],
    explanation: 'If Alder had missed its deadline, it could not have received a bonus. The rule does not promise a bonus to every project on time, and it says nothing about other projects or how early Alder finished.',
  },
  {
    topic: 'reading_inference',
    question: 'Passage: "In a survey of 2,000 remote workers, most said they were more productive at home. The survey did not measure output." Which conclusion does the passage support?',
    answers: [
      'Most of the workers surveyed believed they were more productive at home.',
      'Remote workers produce more than office workers.',
      'Remote work lowers productivity.',
      'Most employees everywhere would rather work from home.',
    ],
    explanation: 'The survey recorded what workers believed. It did not measure output, compare them with office workers, or ask employees everywhere what they prefer.',
  },
  {
    topic: 'vocabulary',
    question: 'Choose the word that best completes the sentence: "The two studies reached ______ conclusions: one found a strong effect and the other found none."',
    answers: ['contradictory', 'tentative', 'identical', 'redundant'],
    explanation: 'One study found an effect and the other found none, so their conclusions contradict each other. Nothing suggests they were uncertain, the same or unnecessary.',
  },
  {
    topic: 'logical_deduction',
    question: 'Four talks run one after another. The Finance talk is immediately before the Design talk. The Law talk is last. The Data talk is not first. In which position is the Data talk?',
    answers: ['Third', 'First', 'Second', 'Fourth'],
    explanation: 'Law is fourth. Finance and Design are next to each other, so they are first and second, or second and third. The second option would put Data first, which is not allowed. So the order is Finance, Design, Data, Law.',
  },
]

/**
 * A ready-made question 1, so the test starts at once and does not depend on the AI.
 * Null when the test does not open at the expected level.
 */
export function pickInternshipFirstQuestion(difficulty: number, isUniversity: boolean, locale: AssessmentLocale = 'en'): InternshipQuestion | null {
  if (difficulty !== FIRST_QUESTION_DIFFICULTY) return null
  const choices: ReadyQuestion[] = locale === 'en'
    ? (isUniversity ? UNIVERSITY : SCHOOL)
    : FIRST_QUESTIONS_I18N[locale][isUniversity ? 'university' : 'school']
        .map(([topic, question, answers, explanation]) => ({ topic, question, answers, explanation }))
  const picked = choices[Math.floor(Math.random() * choices.length)]

  const answers: string[] = [...picked.answers]
  for (let i = answers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[answers[i], answers[j]] = [answers[j], answers[i]]
  }
  const options = answers.map((text, i) => ({ id: 'ABCD'[i], text }))

  return {
    subject: 'aptitude_verbal',
    topic: picked.topic,
    difficulty,
    question_text: picked.question,
    options,
    correct_answer: options.find((o) => o.text === picked.answers[0])!.id,
    explanation: picked.explanation,
  }
}
