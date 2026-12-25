import type { Metadata } from 'next'
import HomePage from '@/components/landing/HomePage'
import { BLOG_POSTS_FR } from '@/app/blog/posts-fr'

const BASE_URL = 'https://eduentry.com'

export const metadata: Metadata = {
  title: { absolute: 'Évaluation Académique et Personnalité Gratuite | Eduentry' },
  description:
    'Évaluations gratuites : comparaison académique internationale (6–17 ans), forces de caractère VIA (6–20 ans) et préparation au stage dès 14 ans.',
  keywords: [
    'évaluation académique gratuite enfants',
    'référence internationale enfants France',
    'score standardisé percentile',
    'évaluation adaptive PISA GCSE',
    'préparation 11+ test gratuit',
    'référence académique 6 17 ans',
    'évaluation préparation stage lycée',
    'test aptitude stage lycée',
    'évaluation orientation professionnelle élèves',
    'test gratuit évaluation enfants',
    'raisonnement verbal non verbal test',
    'évaluation de personnalité enfant gratuite',
    'test forces du caractère VIA enfants',
    'test de personnalité enfant gratuit',
    'psychologie positive évaluation enfant',
    'forces et domaines de progrès enfant',
  ],
  alternates: {
    canonical: `${BASE_URL}/fr`,
    languages: { fr: `${BASE_URL}/fr`, 'en-GB': BASE_URL, tr: `${BASE_URL}/tr`, es: `${BASE_URL}/es`, ar: `${BASE_URL}/ar`, ru: `${BASE_URL}/ru`, zh: `${BASE_URL}/zh`, 'x-default': BASE_URL },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    url: `${BASE_URL}/fr`,
    siteName: 'Eduentry',
    title: 'Eduentry — Plateforme d\'évaluation académique, de personnalité et de stage',
    description: 'Évaluations gratuites — comparaison académique (6–17 ans), forces du caractère VIA (6–20 ans) et préparation au stage (14+). Rapports IA, gratuits.',
    locale: 'fr_FR',
    images: [{ url: `${BASE_URL}/fr/opengraph-image`, width: 1200, height: 630, alt: 'Eduentry — Plateforme d\'évaluation académique, de personnalité et de stage' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eduentry — Plateforme d\'évaluation académique, de personnalité et de stage',
    description: 'Évaluations gratuites — comparaison académique (6–17 ans), forces du caractère VIA (6–20 ans) et préparation au stage (14+). Rapports IA, gratuits.',
    images: [`${BASE_URL}/fr/opengraph-image`],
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

const ACADEMIC_PROGRAM_SCHEMA_FR = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'Évaluation Académique Adaptative — de 6 à 17 ans',
  description: 'Évaluation adaptative gratuite en Français, Mathématiques, Raisonnement Verbal et Non-Verbal, comparée aux standards du Royaume-Uni, des États-Unis, de PISA et de l\'IB.',
  url: 'https://eduentry.com/fr',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: 'Rapport d\'Évaluation Académique', credentialCategory: 'certificate' },
  timeToComplete: 'PT90M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'Aucun prérequis',
  hasCourse: [
    { '@type': 'Course', name: 'Français', description: 'Compréhension, grammaire, vocabulaire — 15 questions adaptatives' },
    { '@type': 'Course', name: 'Mathématiques', description: 'Arithmétique, algèbre, géométrie, résolution de problèmes — 15 questions adaptatives' },
    { '@type': 'Course', name: 'Raisonnement Verbal', description: 'Analogies, classifications, séquences — 15 questions adaptatives' },
    { '@type': 'Course', name: 'Raisonnement Non-Verbal', description: 'Patterns, raisonnement spatial, matrices — 15 questions adaptatives' },
  ],
}

const INTERNSHIP_PROGRAM_SCHEMA_FR = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'Évaluation de Préparation aux Stages',
  description: 'Évaluation adaptative de 34 questions pour lycéens de plus de 14 ans — mesure l\'aptitude, les connaissances du secteur et les compétences professionnelles en Technologie, Entreprise, Analyse de données et Marketing digital.',
  url: 'https://eduentry.ai/fr',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: 'Rapport de Préparation aux Stages', credentialCategory: 'certificate' },
  timeToComplete: 'PT20M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'Aucun prérequis',
  hasCourse: [
    { '@type': 'Course', name: 'Technologie', description: 'Aptitude, connaissances et compétences pour les stages en technologie et logiciels' },
    { '@type': 'Course', name: 'Entreprise', description: 'Aptitude, connaissances et compétences pour les stages en entreprise et finance' },
    { '@type': 'Course', name: 'Analyse de Données', description: 'Aptitude, connaissances et compétences pour les stages en analyse de données' },
    { '@type': 'Course', name: 'Marketing Digital', description: 'Aptitude, connaissances et compétences pour les stages en marketing digital' },
  ],
}

const PERSONALITY_PROGRAM_SCHEMA_FR = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'Évaluation de Personnalité et Forces du Caractère — 6–20 ans',
  description: 'Questionnaire VIA des Forces du Caractère complété par les parents. Identifie 24 traits de caractère sur 6 vertus et génère un rapport de forces et de développement avec IA.',
  url: 'https://eduentry.com/fr/evaluation-de-personnalite',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: 'Rapport des Forces du Caractère', credentialCategory: 'certificate' },
  timeToComplete: 'PT15M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'Aucun prérequis — complété par les parents au nom de l\'enfant',
  hasCourse: [
    { '@type': 'Course', name: 'Sagesse', description: 'Curiosité, Créativité, Amour de l\'apprentissage, Perspective, Jugement' },
    { '@type': 'Course', name: 'Courage', description: 'Bravoure, Persévérance, Honnêteté, Entrain' },
    { '@type': 'Course', name: 'Humanité', description: 'Amour, Bienveillance, Intelligence sociale' },
    { '@type': 'Course', name: 'Justice', description: 'Esprit d\'équipe, Équité, Leadership' },
    { '@type': 'Course', name: 'Tempérance', description: 'Pardon, Humilité, Prudence, Autocontrôle' },
    { '@type': 'Course', name: 'Transcendance', description: 'Gratitude, Espoir, Humour, Appréciation de la beauté, Spiritualité' },
  ],
}

const SOFTWARE_SCHEMA_FR = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Eduentry',
  url: 'https://eduentry.com',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web Browser',
  description: 'Évaluations gratuites alimentées par l\'IA — comparaison académique, évaluation des forces du caractère VIA et préparation au stage — pour les enfants à partir de 6 ans.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', description: 'Gratuit — sans abonnement' },
}

export default function FrenchHomePage() {
  const posts = BLOG_POSTS_FR.slice(0, 3).map((p) => ({ slug: p.slug, title: p.shortTitle }))
  return (
    <main className="min-h-screen bg-white" lang="fr">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_SCHEMA_FR) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ACADEMIC_PROGRAM_SCHEMA_FR) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(INTERNSHIP_PROGRAM_SCHEMA_FR) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSONALITY_PROGRAM_SCHEMA_FR) }} />
      <HomePage locale="fr" posts={posts} />
    </main>
  )
}
