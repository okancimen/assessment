import type { Metadata } from 'next'
import { seoTitle } from '@/app/ai/_lib/seo-title'
import TrackPageTemplate from '@/app/ai/_lib/TrackPageTemplate'
import { TRACK_I18N } from '@/app/ai/_lib/track-i18n'

const d = TRACK_I18N.es['data-analytics']
const BASE_URL = 'https://eduentry.ai'
const TRACK_URL = `${BASE_URL}/es/analisis-de-datos`

export const metadata: Metadata = {
  title: seoTitle(d.meta.title),
  description: d.meta.description,
  keywords: ['prácticas análisis de datos', 'evaluación datos instituto', 'prácticas ciencia de datos estudiantes', 'test SQL bachillerato', 'prácticas estadística estudiantes', 'experiencia laboral datos', 'evaluación análisis datos'],
  alternates: {
    canonical: TRACK_URL,
    languages: { es: TRACK_URL, tr: `${BASE_URL}/tr/veri-analitigi`, fr: `${BASE_URL}/fr/analyse-de-donnees`, ar: `${BASE_URL}/ar/bayanat`, ru: `${BASE_URL}/ru/analiz-dannykh`, zh: `${BASE_URL}/zh/shuju`, 'en-GB': `${BASE_URL}/data-analytics`, 'x-default': `${BASE_URL}/data-analytics` },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website',
    title: d.meta.title,
    description: d.meta.description,
    url: TRACK_URL,
    siteName: 'Eduentry.ai',
    locale: 'es_ES',
    alternateLocale: ['en_GB', 'tr_TR'],
    images: [{ url: `${TRACK_URL}/opengraph-image`, width: 1200, height: 630, alt: d.meta.title }],
  },
  twitter: { card: 'summary_large_image' as const, title: d.meta.title, description: d.meta.description },
}

export default function DataAnalyticsTrackES() {
  return <TrackPageTemplate track="data-analytics" locale="es" />
}
