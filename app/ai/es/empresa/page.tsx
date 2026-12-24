import type { Metadata } from 'next'
import { seoTitle } from '@/app/ai/_lib/seo-title'
import TrackPageTemplate from '@/app/ai/_lib/TrackPageTemplate'
import { TRACK_I18N } from '@/app/ai/_lib/track-i18n'

const d = TRACK_I18N.es.business
const BASE_URL = 'https://eduentry.ai'
const TRACK_URL = `${BASE_URL}/es/empresa`

export const metadata: Metadata = {
  title: seoTitle(d.meta.title),
  description: d.meta.description,
  keywords: ['prácticas empresa instituto', 'evaluación prácticas empresa', 'prácticas business estudiantes', 'test aptitud empresarial', 'prácticas finanzas bachillerato', 'experiencia laboral empresa', 'evaluación comercial estudiantes'],
  alternates: {
    canonical: TRACK_URL,
    languages: { es: TRACK_URL, tr: `${BASE_URL}/tr/is-dunyasi`, fr: `${BASE_URL}/fr/entreprise`, ar: `${BASE_URL}/ar/aamal`, ru: `${BASE_URL}/ru/biznes`, zh: `${BASE_URL}/zh/shangye`, 'en-GB': `${BASE_URL}/business`, 'x-default': `${BASE_URL}/business` },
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

export default function BusinessTrackES() {
  return <TrackPageTemplate track="business" locale="es" />
}
