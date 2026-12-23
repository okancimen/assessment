import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'

/** Language names and rules for AI-written test content. English uses the original prompts unchanged. */
type OtherLocale = Exclude<AssessmentLocale, 'en'>

export const LANGUAGE_NAMES: Record<AssessmentLocale, string> = {
  en: 'British English',
  tr: 'Turkish (Türkiye)',
  fr: 'French (France)',
  es: 'Spanish (neutral, understood in Spain and Latin America)',
  ar: 'Modern Standard Arabic',
  ru: 'Russian',
  zh: 'Simplified Chinese (Mandarin)',
}

/** What the language section tests, because each language has its own spelling and grammar difficulties. */
export const LANGUAGE_RULES: Record<OtherLocale, string> = {
  tr: `- Grammar: suffixes, vowel harmony, tense and person agreement, sentence elements (özne, yüklem, nesne), cümlede anlam.
- Spelling: follow the TDK spelling guide (separate or joined "de/da", "ki", "mi"; capital letters; common misspellings such as "herşey" for "her şey").
- Punctuation: comma, full stop, apostrophe with proper names, question mark, following TDK rules.`,
  fr: `- Grammar: agreement (accord du participe passé, adjectif), conjugation, pronouns, nature and function of words.
- Spelling: homophones (a/à, et/est, ces/ses), accents, silent letters, plurals. If the 1990 reform allows two spellings, avoid that word.
- Punctuation: commas, quotation marks, question marks, following standard French usage.`,
  es: `- Grammar: gender and number agreement, verb tenses, ser/estar, pronouns. Avoid regional forms (vosotros or vos) as the tested point.
- Spelling: accents (tildes), b/v, h, g/j, ll/y, following the RAE.
- Punctuation: commas, opening and closing question and exclamation marks, following the RAE.`,
  ar: `- Grammar: nahw and sarf suited to the age (المبتدأ والخبر، الفاعل والمفعول به، المذكر والمؤنث، المفرد والمثنى والجمع). Add diacritics only where they are needed to avoid ambiguity.
- Spelling: hamza forms, taa marbuta or haa, alif maqsura or yaa.
- Punctuation: Arabic marks (، ؛ ؟).`,
  ru: `- Grammar: case endings, verb aspect, agreement, parts of speech.
- Spelling: unstressed vowels, не with different parts of speech, н/нн, soft and hard signs, -тся/-ться.
- Punctuation: commas in complex sentences, direct speech, dashes, following standard Russian rules.`,
  zh: `- Grammar: word order, measure words, conjunctions, 病句 (find or correct the faulty sentence).
- Spelling means characters: 错别字, choosing between similar characters or homophones, and pinyin for younger children.
- Punctuation: Chinese marks (，。、；：“”《》).`,
}

export const isTranslated = (locale: AssessmentLocale): locale is OtherLocale => locale !== 'en'

const NON_LATIN: Partial<Record<AssessmentLocale, RegExp>> = {
  ar: /\p{Script=Arabic}/gu,
  ru: /\p{Script=Cyrillic}/gu,
  zh: /\p{Script=Han}/gu,
}

/** Catches text that came back in English instead of the requested language. */
export function isInLanguage(text: string, locale: AssessmentLocale): boolean {
  if (locale === 'en') return true
  const script = NON_LATIN[locale]
  if (script) {
    const own = text.match(script)?.length ?? 0
    const latin = text.match(/\p{Script=Latin}/gu)?.length ?? 0
    return own > latin
  }
  // None of these is a word in Turkish, French or Spanish.
  return !/\b(the|which|what|following)\b/i.test(text)
}
