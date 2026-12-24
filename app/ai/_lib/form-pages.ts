import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { FORMS } from '@/lib/internship-i18n/forms'
import { ASSESSMENT_LOCALES, type AssessmentLocale } from '@/lib/assessment-i18n/locales'
import { fellowshipApplyPath } from './paths'

const BASE_URL = 'https://eduentry.ai'

/** Languages served by app/ai/[locale]. English has its own addresses without a prefix. */
export const PREFIXED_LOCALES = ASSESSMENT_LOCALES.filter((l) => l !== 'en')

export function prefixedLocale(value: string): AssessmentLocale {
  return PREFIXED_LOCALES.find((l) => l === value) ?? notFound()
}

export function fellowshipApplyMetadata(locale: AssessmentLocale): Metadata {
  const { metaTitle, metaDescription } = FORMS[locale].fellowship
  const url = (l: AssessmentLocale) => `${BASE_URL}${fellowshipApplyPath(l)}`
  return {
    title: { absolute: metaTitle },
    description: metaDescription,
    alternates: {
      canonical: url(locale),
      languages: { 'en-GB': url('en'), ...Object.fromEntries(PREFIXED_LOCALES.map((l) => [l, url(l)])), 'x-default': url('en') },
    },
  }
}
