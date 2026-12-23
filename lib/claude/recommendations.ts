import Anthropic from '@anthropic-ai/sdk'
import { SUBJECT_LABELS, Subject } from '@/types'
import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'
import { LANGUAGE_NAMES, isTranslated } from './language'

const client = new Anthropic()

export interface Recommendation {
  subject: string
  tip: string
}

export async function generateRecommendations(
  childName: string,
  age: number,
  subjectScores: Record<string, { standardized_score: number; percentage: number }>,
  locale: AssessmentLocale = 'en'
): Promise<Recommendation[]> {
  const translated = isTranslated(locale)
  const language = LANGUAGE_NAMES[locale]
  // Outside English the "english" subject tests the child's own language.
  const label = (s: string) => (translated && s === 'english' ? `${language} language skills` : SUBJECT_LABELS[s as Subject])
  const sorted = Object.entries(subjectScores).sort((a, b) => a[1].standardized_score - b[1].standardized_score)
  const scoreLines = sorted
    .map(([s, v]) => `- ${label(s)} (key: ${s}): score ${v.standardized_score} (${v.percentage}% correct)`)
    .join('\n')

  const prompt = `You are an educational advisor reviewing a child's standardised academic assessment.

Child: ${childName}, Age: ${age} years
Results (mean=100, SD=15 scale — lower scores need more support):
${scoreLines}

Write exactly 4 concise, actionable improvement tips. Prioritise the weakest areas first.
Each tip must be practical, positive, and 1-2 sentences — something a parent can act on this week.
${translated ? `Write every tip in ${language}, in natural wording for a parent. Keep the "subject" values as the English keys given above.\n` : ''}`

  const message = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: translated ? 1500 : 600,
    messages: [{ role: 'user', content: prompt }],
    output_config: {
      format: {
        type: 'json_schema',
        schema: {
          type: 'object',
          properties: {
            tips: {
              type: 'array',
              items: {
                type: 'object',
                properties: { subject: { type: 'string', enum: Object.keys(subjectScores) }, tip: { type: 'string' } },
                required: ['subject', 'tip'],
                additionalProperties: false,
              },
            },
          },
          required: ['tips'],
          additionalProperties: false,
        },
      },
    },
  })

  const content = message.content[0]
  if (content.type !== 'text') throw new Error('Unexpected response type')

  return (JSON.parse(content.text) as { tips: Recommendation[] }).tips
}
