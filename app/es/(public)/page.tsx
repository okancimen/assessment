import type { Metadata } from 'next'
import HomePage from '@/components/landing/HomePage'
import { BLOG_POSTS_ES } from '@/app/blog/posts-es'

const BASE_URL = 'https://eduentry.com'

export const metadata: Metadata = {
  title: { absolute: 'Evaluación Académica y de Personalidad Gratis | Eduentry' },
  description:
    'Evaluaciones gratuitas: comparación académica internacional (6–17 años), fortalezas de carácter VIA (6–20) y preparación para prácticas (desde 14).',
  keywords: [
    'evaluación académica gratuita niños',
    'referencia internacional niños Reino Unido',
    'puntuación estandarizada percentil',
    'evaluación adaptativa PISA GCSE',
    'preparación 11+ prueba gratuita',
    'referencia académica 6 17 años',
    'evaluación preparación prácticas instituto',
    'prueba aptitud prácticas instituto',
    'evaluación orientación profesional estudiantes',
    'prueba gratuita evaluación niños',
    'razonamiento verbal no verbal prueba',
    'evaluación de personalidad infantil gratuita',
    'test de fortalezas del carácter VIA niños',
    'test de personalidad niños gratis',
    'evaluación psicología positiva niños',
    'fortalezas y áreas de mejora niños',
  ],
  alternates: {
    canonical: `${BASE_URL}/es`,
    languages: { es: `${BASE_URL}/es`, 'en-GB': BASE_URL, tr: `${BASE_URL}/tr`, fr: `${BASE_URL}/fr`, ar: `${BASE_URL}/ar`, ru: `${BASE_URL}/ru`, zh: `${BASE_URL}/zh`, 'x-default': BASE_URL },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    url: `${BASE_URL}/es`,
    siteName: 'Eduentry',
    title: 'Eduentry — Plataforma de Evaluación Académica, de Personalidad y de Prácticas',
    description: 'Evaluaciones gratuitas — comparación académica (6–17 años), fortalezas del carácter VIA (6–20 años) y preparación para prácticas (14+). Informes con IA, gratis.',
    locale: 'es_ES',
    images: [{ url: `${BASE_URL}/es/opengraph-image`, width: 1200, height: 630, alt: 'Eduentry — Plataforma de Evaluación Académica, de Personalidad y de Prácticas' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eduentry — Plataforma de Evaluación Académica, de Personalidad y de Prácticas',
    description: 'Evaluaciones gratuitas — comparación académica (6–17 años), fortalezas del carácter VIA (6–20 años) y preparación para prácticas (14+). Informes con IA, gratis.',
    images: [`${BASE_URL}/es/opengraph-image`],
  },
}

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://eduentry.com/#website',
  name: 'Eduentry',
  url: 'https://eduentry.com',
  publisher: { '@id': 'https://eduentry.com/#organization' },
  potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: 'https://eduentry.com/search?q={search_term_string}' }, 'query-input': 'required name=search_term_string' },
}

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://eduentry.com/#organization',
  name: 'Eduentry',
  url: 'https://eduentry.com',
  logo: { '@type': 'ImageObject', url: 'https://eduentry.com/logo.png', width: 200, height: 60 },
  foundingDate: '2026',
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: 'support@eduentry.com' },
}

const ACADEMIC_PROGRAM_SCHEMA_ES = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'Evaluación Académica Adaptativa — 6 a 17 años',
  description: 'Evaluación adaptativa gratuita en Lengua, Matemáticas, Razonamiento Verbal y No Verbal comparada con estándares del Reino Unido, EE.UU., PISA e IB.',
  url: 'https://eduentry.com/es',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: 'Informe de Evaluación Académica', credentialCategory: 'certificate' },
  timeToComplete: 'PT90M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'Sin requisitos previos',
  hasCourse: [
    { '@type': 'Course', name: 'Lengua', description: 'Comprensión lectora, gramática, vocabulario — 15 preguntas adaptativas' },
    { '@type': 'Course', name: 'Matemáticas', description: 'Aritmética, álgebra, geometría, resolución de problemas — 15 preguntas adaptativas' },
    { '@type': 'Course', name: 'Razonamiento Verbal', description: 'Analogías, clasificaciones, secuencias — 15 preguntas adaptativas' },
    { '@type': 'Course', name: 'Razonamiento No Verbal', description: 'Patrones, razonamiento espacial, matrices — 15 preguntas adaptativas' },
  ],
}

const INTERNSHIP_PROGRAM_SCHEMA_ES = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'Evaluación de Preparación para Prácticas',
  description: 'Evaluación adaptativa de 34 preguntas para estudiantes de instituto mayores de 14 años — mide aptitud, conocimientos del sector y habilidades profesionales en Tecnología, Empresa, Análisis de Datos y Marketing Digital.',
  url: 'https://eduentry.ai/es',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: 'Informe de Preparación para Prácticas', credentialCategory: 'certificate' },
  timeToComplete: 'PT20M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'Sin requisitos previos',
  hasCourse: [
    { '@type': 'Course', name: 'Tecnología', description: 'Aptitud, conocimientos y habilidades para prácticas en tecnología y software' },
    { '@type': 'Course', name: 'Empresa', description: 'Aptitud, conocimientos y habilidades para prácticas en empresa y finanzas' },
    { '@type': 'Course', name: 'Análisis de Datos', description: 'Aptitud, conocimientos y habilidades para prácticas en análisis de datos' },
    { '@type': 'Course', name: 'Marketing Digital', description: 'Aptitud, conocimientos y habilidades para prácticas en marketing digital' },
  ],
}

const PERSONALITY_PROGRAM_SCHEMA_ES = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'Evaluación de Personalidad y Fortalezas del Carácter — 6–20 años',
  description: 'Cuestionario VIA de Fortalezas del Carácter completado por los padres. Identifica 24 rasgos de carácter en 6 virtudes y genera un informe de fortalezas y desarrollo con IA.',
  url: 'https://eduentry.com/es/evaluacion-de-personalidad',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: 'Informe de Fortalezas del Carácter', credentialCategory: 'certificate' },
  timeToComplete: 'PT15M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'Sin requisitos previos — completado por los padres en nombre del niño',
  hasCourse: [
    { '@type': 'Course', name: 'Sabiduría', description: 'Curiosidad, Creatividad, Amor por el aprendizaje, Perspectiva, Juicio' },
    { '@type': 'Course', name: 'Valentía', description: 'Valentía, Perseverancia, Honestidad, Entusiasmo' },
    { '@type': 'Course', name: 'Humanidad', description: 'Amor, Amabilidad, Inteligencia social' },
    { '@type': 'Course', name: 'Justicia', description: 'Trabajo en equipo, Equidad, Liderazgo' },
    { '@type': 'Course', name: 'Templanza', description: 'Perdón, Humildad, Prudencia, Autorregulación' },
    { '@type': 'Course', name: 'Trascendencia', description: 'Gratitud, Esperanza, Humor, Apreciación de la belleza, Espiritualidad' },
  ],
}

const SOFTWARE_SCHEMA_ES = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Eduentry',
  url: 'https://eduentry.com',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web Browser',
  description: 'Evaluaciones gratuitas con IA — comparación académica, evaluación de fortalezas del carácter VIA y preparación para prácticas — para niños de 6 años en adelante.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', description: 'Gratuito — sin suscripción' },
}

export default function SpanishHomePage() {
  const posts = BLOG_POSTS_ES.slice(0, 3).map((p) => ({ slug: p.slug, title: p.shortTitle }))
  return (
    <main className="min-h-screen bg-white" lang="es">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_SCHEMA_ES) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ACADEMIC_PROGRAM_SCHEMA_ES) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(INTERNSHIP_PROGRAM_SCHEMA_ES) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSONALITY_PROGRAM_SCHEMA_ES) }} />
      <HomePage locale="es" posts={posts} />
    </main>
  )
}
