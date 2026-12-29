import type { Metadata } from 'next'
import { metadata as homeMetadata } from '../page'

const BASE_URL = 'https://eduentry.ai'
const PAGE_URL = `${BASE_URL}/en`

export const metadata: Metadata = {
  title: { absolute: 'Internship Readiness Assessment UK — Free AI Report | Eduentry.ai' },
  description: 'Free AI-powered internship assessment for high school students aged 14–18 in the UK. 34 adaptive questions across Tech, Business, Data and Marketing. Instant personalised readiness report.',
  alternates: {
    canonical: `${BASE_URL}/en`,
    languages: {
      'en-GB': PAGE_URL,
      tr: `${BASE_URL}/tr`,
      es: `${BASE_URL}/es`,
      fr: `${BASE_URL}/fr`,
      ar: `${BASE_URL}/ar`,
      ru: `${BASE_URL}/ru`,
      zh: `${BASE_URL}/zh`,
      'x-default': `${BASE_URL}/en`,
    },
  },
  // The page is the same as app/ai/page.tsx, so its share title and image are too
  openGraph: homeMetadata.openGraph,
  twitter: homeMetadata.twitter,
}

export { default } from '../page'
