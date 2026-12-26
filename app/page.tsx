import type { Metadata } from 'next'
import HomePage from '@/components/landing/HomePage'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import { LIVE_BLOG_POSTS } from '@/app/blog/posts'

export const metadata: Metadata = {
  title: { absolute: 'Eduentry: Free Academic & 11+ Assessment for Ages 6–18' },
  description:
    'Free tests that show what your child is good at and what to practise: academic (ages 6–17), character strengths (6–20) and internship readiness (14+).',
  keywords: [
    'free children academic assessment',
    'standardised score percentile ranking',
    'adaptive academic assessment',
    '11 plus preparation free test',
    'academic benchmark ages 6 17',
    'internship readiness assessment high school',
    'high school internship aptitude test',
    'work readiness assessment students 14+',
    'career readiness test UK',
    'free online assessment children',
    'verbal reasoning non-verbal reasoning test',
    'child personality assessment free',
    'VIA character strengths test children',
    'free child character strengths assessment',
    'positive psychology child test',
    'child strengths and weaknesses test',
    'personality test kids free online',
  ],
  alternates: { canonical: 'https://eduentry.com', languages: { 'en-GB': 'https://eduentry.com', es: 'https://eduentry.com/es', tr: 'https://eduentry.com/tr', fr: 'https://eduentry.com/fr', ar: 'https://eduentry.com/ar', ru: 'https://eduentry.com/ru', zh: 'https://eduentry.com/zh', 'x-default': 'https://eduentry.com' } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    url: 'https://eduentry.com',
    siteName: 'Eduentry',
    title: 'Eduentry: Free Adaptive Academic & 11+ Assessment (Ages 6–18)',
    description:
      'Free adaptive assessments — academic benchmarking (ages 6–17), VIA character strengths personality assessment (ages 6–20), and internship readiness (14+). AI-powered reports, free forever.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Eduentry — Academic Assessment & Internship Readiness Platform' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eduentry: Free Adaptive Academic & 11+ Assessment (Ages 6–18)',
    description: 'Free adaptive assessments — academic benchmarking (ages 6–17), VIA character strengths (ages 6–20), and internship readiness (14+). AI-powered reports, free forever.',
    images: ['/opengraph-image'],
  },
}

const SOFTWARE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Eduentry',
  url: 'https://eduentry.com',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web Browser',
  description: 'Free AI-powered assessments — academic benchmarking, VIA character strengths personality assessment, and internship readiness — for children aged 6 and above.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', description: 'Free — no subscription required' },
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
  description: 'Eduentry provides three free assessments: an academic benchmark (ages 6–17) measuring English, Maths, Verbal Reasoning, and Non-Verbal Reasoning; a VIA Character Strengths personality assessment (ages 6–20) identifying 24 traits across 6 virtues; and an internship readiness assessment (ages 14–18) across Technology, Business, Data Analytics, and Digital Marketing tracks.',
  url: 'https://eduentry.com',
  logo: { '@type': 'ImageObject', url: 'https://eduentry.com/logo.png', width: 200, height: 60 },
  foundingDate: '2023',
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: 'support@eduentry.com' },
  knowsAbout: [
    '11+ preparation',
    'grammar school admissions',
    'adaptive assessment',
    'Item Response Theory',
    'standardised scoring',
    'internship readiness',
    'UK secondary school selection',
    'gifted education',
    'academic benchmarking',
    'VIA character strengths',
    'positive psychology assessment',
    'child personality assessment',
    'character development children',
  ],
  sameAs: [
    'https://www.linkedin.com/company/eduentry',
    'https://x.com/eduentrycom',
    'https://www.youtube.com/@eduentrycom',
    'https://www.instagram.com/eduentrycom',
    'https://eduentry.ai',
  ],
  parentOrganization: {
    '@type': 'Organization',
    name: 'Magenta Networks Pte Ltd',
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: 'https://eduentry.com/search?q={search_term_string}' },
    'query-input': 'required name=search_term_string',
  },
}

const ACADEMIC_PROGRAM_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'Adaptive Academic Assessment — Ages 6–17',
  description: 'Free adaptive assessment in English, Maths, Verbal and Non-Verbal Reasoning. Estimated scores and percentiles, with AI-generated recommendations.',
  url: 'https://eduentry.com',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: {
    '@type': 'EducationalOccupationalCredential',
    name: 'Academic Assessment Report',
    credentialCategory: 'certificate',
  },
  timeToComplete: 'PT90M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'No prerequisites required',
  hasCourse: [
    { '@type': 'Course', name: 'English', description: 'Reading comprehension, grammar, vocabulary — 15 adaptive questions' },
    { '@type': 'Course', name: 'Mathematics', description: 'Arithmetic, algebra, geometry, problem-solving — 15 adaptive questions' },
    { '@type': 'Course', name: 'Verbal Reasoning', description: 'Analogies, classifications, sequences — 15 adaptive questions' },
    { '@type': 'Course', name: 'Non-Verbal Reasoning', description: 'Patterns, spatial reasoning, matrices — 15 adaptive questions' },
  ],
}

const INTERNSHIP_PROGRAM_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'Internship Readiness Assessment',
  description: 'A 34-question adaptive assessment for high school students aged 14+ evaluating general aptitude, domain knowledge, workplace skills, and career interest profile across Technology, Business, Data Analytics, and Digital Marketing tracks.',
  url: 'https://eduentry.ai',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: {
    '@type': 'EducationalOccupationalCredential',
    name: 'Internship Readiness Report',
    credentialCategory: 'certificate',
  },
  timeToComplete: 'PT20M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'No prerequisites required',
  hasCourse: [
    { '@type': 'Course', name: 'Technology', description: 'Aptitude, domain knowledge and workplace skills for technology and software internships — adaptive questions' },
    { '@type': 'Course', name: 'Business', description: 'Aptitude, domain knowledge and workplace skills for business and finance internships — adaptive questions' },
    { '@type': 'Course', name: 'Data Analytics', description: 'Aptitude, domain knowledge and workplace skills for data analytics internships — adaptive questions' },
    { '@type': 'Course', name: 'Digital Marketing', description: 'Aptitude, domain knowledge and workplace skills for digital marketing internships — adaptive questions' },
  ],
}


const PERSONALITY_PROGRAM_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'Personality & Character Strengths Assessment — Ages 6–20',
  description: 'Free parent-rated VIA Character Strengths survey for children and teens. Identifies 24 character traits across 6 virtues — Wisdom, Courage, Humanity, Justice, Temperance, and Transcendence — with an AI-generated strengths and growth report.',
  url: 'https://eduentry.com/personality-assessment',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: {
    '@type': 'EducationalOccupationalCredential',
    name: 'Character Strengths Report',
    credentialCategory: 'certificate',
  },
  timeToComplete: 'PT15M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'Completed by parent on behalf of child — no prerequisites required',
  hasCourse: [
    { '@type': 'Course', name: 'Wisdom', description: 'Curiosity, Creativity, Love of Learning, Perspective, Judgment — cognitive strengths' },
    { '@type': 'Course', name: 'Courage', description: 'Bravery, Perseverance, Honesty, Zest — strengths exercised under challenge' },
    { '@type': 'Course', name: 'Humanity', description: 'Love, Kindness, Social Intelligence — interpersonal strengths' },
    { '@type': 'Course', name: 'Justice', description: 'Teamwork, Fairness, Leadership — civic and community strengths' },
    { '@type': 'Course', name: 'Temperance', description: 'Forgiveness, Humility, Prudence, Self-Regulation — strengths that protect against excess' },
    { '@type': 'Course', name: 'Transcendence', description: 'Appreciation of Beauty, Gratitude, Hope, Humour, Spirituality — strengths connecting to larger meaning' },
  ],
}

// The searches that bring most visitors, plus the main exam pages
const TOOLS = [
  { href: '/tools/map-percentile-calculator', label: 'NWEA MAP percentile calculator' },
  { href: '/tools/map-scores-by-grade-level-2026', label: 'MAP scores by grade' },
  { href: '/us/cogat-score-lookup', label: 'CogAT score lookup' },
  { href: '/11-plus', label: '11+ practice assessment' },
  { href: '/verbal-reasoning-test', label: 'Verbal reasoning test' },
  { href: '/non-verbal-reasoning-test', label: 'Non-verbal reasoning test' },
  { href: '/character-strengths-survey', label: 'Character strengths survey' },
  { href: '/grammar-schools', label: 'Grammar schools by area' },
  { href: '/your-childs-potential', label: 'What your child’s scores mean' },
]

export default function LandingPage() {
  const posts = LIVE_BLOG_POSTS.slice(0, 3).map((p) => ({ slug: p.slug, title: p.shortTitle }))
  return (
    <main className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ACADEMIC_PROGRAM_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(INTERNSHIP_PROGRAM_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSONALITY_PROGRAM_SCHEMA) }} />
      <PublicNav />
      <HomePage locale="en" posts={posts} tools={TOOLS} />
      <PublicFooter />
    </main>
  )
}
