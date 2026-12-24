import type { Metadata } from 'next'
import { seoTitle } from '@/app/ai/_lib/seo-title'
import TrackPageTemplate from '@/app/ai/_lib/TrackPageTemplate'
import { TRACK_I18N } from '@/app/ai/_lib/track-i18n'

const d = TRACK_I18N.tr.business
const BASE_URL = 'https://eduentry.ai'
const TRACK_URL = `${BASE_URL}/tr/is-dunyasi`

export const metadata: Metadata = {
  title: seoTitle(d.meta.title),
  description: d.meta.description,
  keywords: ['iş dünyası stajı', 'staj değerlendirmesi lise', 'iş staj hazırlığı', 'işletme stajı öğrenci', 'finans stajı değerlendirmesi', 'ticaret stajı lise', 'iş deneyimi değerlendirmesi', 'iş dünyası iş deneyimi'],
  alternates: {
    canonical: TRACK_URL,
    languages: { tr: TRACK_URL, es: `${BASE_URL}/es/empresa`, fr: `${BASE_URL}/fr/entreprise`, ar: `${BASE_URL}/ar/aamal`, ru: `${BASE_URL}/ru/biznes`, zh: `${BASE_URL}/zh/shangye`, 'en-GB': `${BASE_URL}/business`, 'x-default': `${BASE_URL}/business` },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website',
    title: d.meta.title,
    description: d.meta.description,
    url: TRACK_URL,
    siteName: 'Eduentry.ai',
    locale: 'tr_TR',
    alternateLocale: ['en_GB', 'es_ES'],
    images: [{ url: `${TRACK_URL}/opengraph-image`, width: 1200, height: 630, alt: d.meta.title }],
  },
  twitter: { card: 'summary_large_image' as const, title: d.meta.title, description: d.meta.description },
}

export default function BusinessTrackTR() {
  return <TrackPageTemplate track="business" locale="tr" />
}
