import type { Metadata } from 'next'
import Link from 'next/link'
import { SUBJECT_LABELS, SUBJECT_DESCRIPTIONS, SUBJECTS } from '@/types'
import BellCurve from '@/components/landing/BellCurve'
import { LazyTestimonialsCarousel as TestimonialsCarousel } from '@/components/landing/TestimonialsCarouselLazy'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import { BLOG_POSTS } from '@/app/blog/posts'
import CtaLink from '@/components/ui/CtaLink'

export const metadata: Metadata = {
  title: { absolute: 'Eduentry: Free Adaptive Academic & 11+ Assessment (Ages 6–18)' },
  description:
    'See how your child compares internationally — free. Academic benchmark ages 6–17, character strengths profile 6–20, internship readiness 14+. Standardised scores and AI-generated reports, no subscription needed.',
  keywords: [
    'free children academic assessment',
    'international benchmark children UK',
    'standardised score percentile ranking',
    'adaptive assessment PISA GCSE SAT',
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

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Is Eduentry free to use?', acceptedAnswer: { '@type': 'Answer', text: "Yes, completely free. No subscriptions, hidden fees, or premium tiers. Create a free account, add your child's profile, and start the assessment at no cost." } },
    { '@type': 'Question', name: 'What subjects does the academic assessment cover?', acceptedAnswer: { '@type': 'Answer', text: "English (reading comprehension, grammar, vocabulary), Mathematics (arithmetic, algebra, geometry, problem-solving), Verbal Reasoning (analogies, classifications, sequences), and Non-Verbal Reasoning (patterns, spatial reasoning, matrices). Each subject has 15 adaptive questions." } },
    { '@type': 'Question', name: 'What is a percentile ranking?', acceptedAnswer: { '@type': 'Answer', text: "A percentile ranking shows how your child compares to all other children of the same age. A score in the 80th percentile means your child performed better than 80% of children at that age level. Eduentry uses a standardised scale with a mean of 100 and a standard deviation of 15 — the same scale used by PISA and most professional assessments." } },
    { '@type': 'Question', name: 'What is the internship assessment?', acceptedAnswer: { '@type': 'Answer', text: "A separate 34-question adaptive assessment for high school students aged 14+. It evaluates general aptitude, domain knowledge, workplace skills, and interest profile across four career tracks: Technology, Business, Data Analytics, and Digital Marketing. Results include a personalised readiness report and AI-generated career insights." } },
    { '@type': 'Question', name: 'Can I use Eduentry to prepare for the 11+?', acceptedAnswer: { '@type': 'Answer', text: "Yes. The four subjects — English, Mathematics, Verbal Reasoning, and Non-Verbal Reasoning — directly mirror the 11+ exam structure used by grammar schools in England. Eduentry gives you a standardised score and percentile ranking so you know exactly where your child stands before sitting the real exam." } },
    { '@type': 'Question', name: 'What score is considered good?', acceptedAnswer: { '@type': 'Answer', text: "A score of 100 is exactly average. 95–109 is the average range, 110–119 is Above Average, and 120+ is Exceptional. For 11+ grammar school entry, competitive scores are typically 115 and above — though the most selective schools in areas like London require 127+." } },
    { '@type': 'Question', name: 'How long does each assessment take?', acceptedAnswer: { '@type': 'Answer', text: "The academic assessment is 60 questions across 4 subjects — most children complete it within an hour. The internship assessment is 34 questions — most students finish in around 20 minutes. Progress is automatically saved so both can be paused and resumed at any time." } },
    { '@type': 'Question', name: 'How does the adaptive technology work?', acceptedAnswer: { '@type': 'Answer', text: "Eduentry uses 2-Parameter Logistic (2PL) Item Response Theory with MAP estimation — the same model used in PISA, GCSE, and SAT. After each answer, the system updates its estimate of the student's ability and selects the next question to maximise measurement precision." } },
    { '@type': 'Question', name: 'Can I add more than one child?', acceptedAnswer: { '@type': 'Answer', text: "Yes. A single parent account supports multiple child profiles. Each child has their own assessment history, scores, and personalised recommendations. There is no limit on the number of children you can add." } },
    { '@type': 'Question', name: 'Is my data private?', acceptedAnswer: { '@type': 'Answer', text: "Yes. All data is stored securely with row-level security — only you can access your results. We do not sell or share data with any third parties. The service is fully GDPR-compliant." } },
    { '@type': 'Question', name: 'What is the personality assessment?', acceptedAnswer: { '@type': 'Answer', text: "A free parent-rated survey based on the VIA Character Strengths framework — the most peer-reviewed positive psychology instrument in the world. Parents rate 24 character traits across 6 virtues (Wisdom, Courage, Humanity, Justice, Temperance, Transcendence). An AI-generated report then identifies the child's top strengths, growth areas, and personalised development activities. Suitable for ages 6–20." } },
  ],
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
  aggregateRating: { '@type': 'AggregateRating', ratingValue: 5.0, reviewCount: 6, bestRating: 5, worstRating: 1 },
  review: [
    {
      '@type': 'Review',
      author: { '@type': 'Person', name: 'Rachel T.' },
      reviewBody: "We used Eduentry before my daughter's 11+ exam. The verbal reasoning score flagged exactly where she needed more practice — she got into her first choice grammar school.",
      reviewRating: { '@type': 'Rating', ratingValue: 5, bestRating: 5 },
    },
    {
      '@type': 'Review',
      author: { '@type': 'Person', name: 'Marcus O.' },
      reviewBody: "I didn't realise how strong my son was at maths relative to his international peers. The percentile ranking gave us real context that school grades simply don't provide.",
      reviewRating: { '@type': 'Rating', ratingValue: 5, bestRating: 5 },
    },
    {
      '@type': 'Review',
      author: { '@type': 'Person', name: 'Aisha P.' },
      reviewBody: "The internship report told me my aptitude was strongest in Data Analytics, which I'd never really considered. I applied for a placement in that track and got it.",
      reviewRating: { '@type': 'Rating', ratingValue: 5, bestRating: 5 },
    },
    {
      '@type': 'Review',
      author: { '@type': 'Person', name: 'Daniel F.' },
      reviewBody: "My son is only 9 but I wanted to know where he stood internationally before secondary school. The PISA benchmarking was exactly what I needed — clear, no-nonsense, and completely free.",
      reviewRating: { '@type': 'Rating', ratingValue: 5, bestRating: 5 },
    },
    {
      '@type': 'Review',
      author: { '@type': 'Person', name: 'Priya K.' },
      reviewBody: "The non-verbal reasoning score was the biggest surprise. My daughter had never been formally tested on spatial reasoning — seeing she was in the 88th percentile gave us real confidence going into school selection.",
      reviewRating: { '@type': 'Rating', ratingValue: 5, bestRating: 5 },
    },
    {
      '@type': 'Review',
      author: { '@type': 'Person', name: 'Tom W.' },
      reviewBody: "I used the internship assessment as part of my UCAS prep. The AI summary gave me specific language for my personal statement — my school counsellor said it was one of the strongest she'd seen.",
      reviewRating: { '@type': 'Rating', ratingValue: 5, bestRating: 5 },
    },
  ],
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
    'PISA benchmarks',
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
  description: 'Free adaptive benchmark measuring English, Maths, Verbal and Non-Verbal Reasoning against UK, US, PISA and IB standards. Standardised scores, percentile rankings, and AI-generated recommendations.',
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

const subjectColors: Record<string, { border: string; accent: string; bg: string }> = {
  english:            { border: '#c7d2fe', accent: '#4F46E5', bg: '#eef2ff' },
  mathematics:        { border: '#99f6e4', accent: '#0F766E', bg: '#f0fdfa' },
  verbal_reasoning:   { border: '#ddd6fe', accent: '#7C3AED', bg: '#f5f3ff' },
  nonverbal_reasoning:{ border: '#fbcfe8', accent: '#BE185D', bg: '#fce7f3' },
}

const subjectSlugs: Record<string, string> = {
  english: 'english',
  mathematics: 'maths',
  verbal_reasoning: 'verbal-reasoning',
  nonverbal_reasoning: 'non-verbal-reasoning',
}

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Structured data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ACADEMIC_PROGRAM_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(INTERNSHIP_PROGRAM_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSONALITY_PROGRAM_SCHEMA) }} />

      <PublicNav />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="bg-[#1d1d1f] text-white">
        <div className="max-w-6xl mx-auto px-6 pt-28 pb-20 text-center">
          <p className="text-xs font-medium text-[#a1a1a7] uppercase tracking-[0.15em] mb-6">
            Assessments for every stage of learning
          </p>
          <h1 className="text-[2.5rem] min-[420px]:text-5xl sm:text-7xl lg:text-8xl font-bold leading-[1.02] tracking-tight mb-7 max-w-5xl mx-auto">
            The right assessment,
            <br />
            <span className="text-[#818CF8]">at the right stage.</span>
          </h1>
          <p className="text-xl sm:text-2xl text-[#a1a1a7] max-w-2xl mx-auto mb-16 leading-relaxed font-light">
            Three free assessments — academic benchmarking, personality strengths, and internship readiness.
          </p>

          {/* Three product cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto text-left">

            {/* Academic card */}
            <div className="bg-[#2d2d2f] rounded-[28px] border border-[#424245] p-10 flex flex-col">
              <p className="text-[11px] text-[#a1a1a7] font-medium uppercase tracking-[0.12em] mb-6">
                Academic Assessment
              </p>
              <h2 className="text-3xl font-bold text-white mb-4 leading-snug tracking-tight">
                How does your child compare globally?
              </h2>
              <p className="text-[#a1a1a7] text-sm leading-relaxed mb-8 flex-1">
                Benchmarked against UK, US, PISA and IB standards — standardised scores and percentile
                rankings across English, Maths, Verbal and Non-Verbal Reasoning.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#a1a1a7] mb-8">
                <span>4 subjects</span>
                <span>·</span>
                <span>Ages 6–17</span>
                <span>·</span>
                <span>Free</span>
              </div>
              <CtaLink
                href="/academic-assessment"
                label="hero_academic"
                className="bg-[#4F46E5] text-white px-7 py-3 rounded-full text-sm font-medium hover:bg-[#4338CA] transition-colors text-center"
              >
                Start free assessment
              </CtaLink>
              <span className="text-center text-[11px] text-[#a1a1a7] mt-3 block">No account needed · first results in ~10 min</span>
              <Link href="/your-childs-potential" className="text-center text-xs text-[#a1a1a7] hover:text-white transition-colors mt-1 py-2 block">
                What does the score mean? →
              </Link>
              <Link href="#academic" aria-label="Learn more about Academic Assessment" className="text-center text-xs text-[#a1a1a7] hover:text-white transition-colors mt-1 py-2 block">
                Learn more ↓
              </Link>
            </div>

            {/* Internship card */}
            <div className="bg-[#eef2ff] rounded-[28px] border border-[#c7d2fe] p-10 flex flex-col">
              <div className="flex items-center gap-2.5 mb-6">
                <p className="text-[11px] text-[#4F46E5] font-medium uppercase tracking-[0.12em]">
                  Internship Assessment
                </p>
                <span className="text-[10px] bg-[#4F46E5] text-white font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  New
                </span>
              </div>
              <h2 className="text-3xl font-bold text-[#1d1d1f] mb-4 leading-snug tracking-tight">
                Is your student ready for the workplace?
              </h2>
              <p className="text-[#636366] text-sm leading-relaxed mb-8 flex-1">
                A 34-question adaptive assessment across aptitude, domain knowledge, workplace skills,
                and interest profile. Personalised readiness report and AI career insights.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#636366] mb-8">
                <span>4 career tracks</span>
                <span>·</span>
                <span>~20 min</span>
                <span>·</span>
                <span>Ages 14+</span>
                <span>·</span>
                <span>Free</span>
              </div>
              <Link
                href="/internship/register"
                className="bg-[#1d1d1f] text-white px-7 py-3 rounded-full text-sm font-medium hover:bg-[#2d2d2f] transition-colors text-center"
              >
                Apply free — ~20 minutes
              </Link>
              <Link href="#internship" aria-label="Learn more about Internship Assessment" className="text-center text-xs text-[#4F46E5] hover:text-[#4338CA] transition-colors mt-4 py-4 block">
                Learn more ↓
              </Link>
            </div>

            {/* Personality card */}
            <div className="bg-[#fffbeb] rounded-[28px] border border-[#fde68a] p-10 flex flex-col">
              <div className="flex items-center gap-2.5 mb-6">
                <p className="text-[11px] text-[#D97706] font-medium uppercase tracking-[0.12em]">
                  Personality Assessment
                </p>
                <span className="text-[10px] bg-[#D97706] text-white font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Quickest start
                </span>
              </div>
              <h2 className="text-3xl font-bold text-[#1d1d1f] mb-4 leading-snug tracking-tight">
                What are your child&apos;s true character strengths?
              </h2>
              <p className="text-[#92400e] text-sm leading-relaxed mb-8 flex-1">
                A parent-rated survey based on the VIA Character Strengths framework — 24 traits across 6 virtues. Pinpoint top strengths and growth areas with an AI-generated development report.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#92400e] mb-8">
                <span>24 traits</span>
                <span>·</span>
                <span>~5 min</span>
                <span>·</span>
                <span>Ages 6–20</span>
                <span>·</span>
                <span>Free</span>
              </div>
              <Link
                href="/personality-assessment"
                className="bg-[#D97706] text-white px-7 py-3 rounded-full text-sm font-medium hover:bg-[#B45309] transition-colors text-center"
              >
                Discover your child&apos;s strengths →
              </Link>
              <span className="text-center text-[11px] text-[#92400e] mt-3 block">No account needed · fastest way to start</span>
              <Link href="#personality" aria-label="Learn more about Personality Assessment" className="text-center text-xs text-[#D97706] hover:text-[#B45309] transition-colors mt-2 py-3 block">
                Learn more ↓
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ── Trust line ────────────────────────────────────────────────────── */}
      <section className="border-b border-[#d2d2d7] bg-[#f5f5f7] py-3">
        <p className="text-center text-[11px] text-[#636366] tracking-wide">
          Built on the same science as PISA, GCSE &amp; SAT &nbsp;·&nbsp; GDPR-compliant &nbsp;·&nbsp; Free
        </p>
      </section>

      {/* ── Social proof ─────────────────────────────────────────────────── */}
      <section className="py-24 bg-white border-b border-[#d2d2d7]">
        <div className="max-w-6xl mx-auto px-6">
          <TestimonialsCarousel />
        </div>
      </section>

      {/* ── Academic section header + sample result ───────────────────── */}
      <section id="academic" className="py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">

            {/* Text */}
            <div className="flex-1">
              <p className="text-xs font-semibold text-[#636366] uppercase tracking-widest mb-4">Academic Assessment · Ages 6–17</p>
              <h2 className="text-4xl sm:text-6xl font-bold text-[#1d1d1f] tracking-tight mb-5 leading-tight">
                See where your child<br />stands internationally.
              </h2>
              <p className="text-[#636366] text-lg leading-relaxed mb-8 max-w-lg">
                A free adaptive benchmark measuring English, Maths, Verbal and Non-Verbal Reasoning
                against UK, US, PISA and IB standards. Results include a standardised score,
                percentile ranking, and AI-generated recommendations.
              </p>
              <div className="flex flex-wrap gap-4">
                <CtaLink
                  href="/academic-assessment"
                  label="academic_section_cta"
                  className="bg-[#4F46E5] text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-[#4338CA] transition-colors"
                >
                  Start free assessment
                </CtaLink>
                <Link href="/methodology" className="text-sm font-semibold text-[#4F46E5] hover:underline flex items-center gap-1.5 px-2">
                  How scoring works →
                </Link>
                <Link href="/sample-report" className="text-sm font-semibold text-[#636366] hover:text-[#1d1d1f] flex items-center gap-1.5 px-2">
                  See a sample report →
                </Link>
              </div>
            </div>

            {/* Sample result visual */}
            <div className="flex-shrink-0 lg:flex-shrink min-w-0 w-full lg:w-auto grid grid-cols-1 sm:grid-cols-[300px_minmax(0,1fr)] lg:grid-cols-1 xl:grid-cols-[300px_minmax(0,1fr)] gap-4">
              {/* Score card */}
              <div className="bg-[#1d1d1f] rounded-3xl border border-[#424245] p-6 w-full lg:w-[300px]">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-[10px] text-[#a1a1a7] font-semibold uppercase tracking-wider">Sample result</p>
                    <p className="font-bold text-white mt-1">Emma · Age 11</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-[#818CF8]">109</div>
                    <div className="text-[11px] text-[#2DD4BF] font-semibold">Above Average</div>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { label: 'English',              score: 103, color: '#4F46E5', pct: 58 },
                    { label: 'Mathematics',          score: 119, color: '#0D9488', pct: 90 },
                    { label: 'Verbal Reasoning',     score: 113, color: '#7C3AED', pct: 79 },
                    { label: 'Non-Verbal Reasoning', score:  91, color: '#DB2777', pct: 27 },
                  ].map((s) => (
                    <div key={s.label}>
                      <div className="flex justify-between text-xs text-[#a1a1a7] mb-1">
                        <span>{s.label}</span>
                        <span className="font-semibold text-white">{s.score}</span>
                      </div>
                      <div className="h-1.5 bg-[#424245] rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${s.pct}%`, background: s.color }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-[#424245] flex items-center gap-2">
                  <span className="text-[10px] text-[#a1a1a7]">Powered by</span>
                  <span className="text-[10px] font-semibold text-[#a1a1a7]">Claude AI · Anthropic</span>
                </div>
              </div>

              {/* Bell curve */}
              <div className="bg-[#1d1d1f] rounded-3xl border border-[#424245] overflow-hidden w-full lg:w-[300px] xl:w-auto min-h-[200px]">
                <BellCurve hideScores />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Subjects ──────────────────────────────────────────────────────── */}
      <section className="bg-white pb-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl sm:text-6xl font-bold text-[#1d1d1f] tracking-tight mb-4">
              Four subjects. One global picture.
            </h2>
            <p className="text-[#636366] max-w-xl mx-auto text-lg">
              The four domains tested by PISA, TIMSS, and the UK and US national curricula —
              each adapting in difficulty to pinpoint your child&apos;s exact level.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SUBJECTS.map((subject) => {
              const c = subjectColors[subject]
              return (
                <Link
                  key={subject}
                  href={`/subjects/${subjectSlugs[subject]}`}
                  className="rounded-3xl p-6 border hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                  style={{ background: c.bg, borderColor: c.border }}
                >
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center mb-4"
                    style={{ background: c.accent + '22' }}
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke={c.accent} strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-[#1d1d1f] mb-2">{SUBJECT_LABELS[subject]}</h3>
                  <p className="text-sm text-[#636366] leading-relaxed">{SUBJECT_DESCRIPTIONS[subject]}</p>
                  <span className="text-xs font-semibold mt-4 block" style={{ color: c.accent }}>Learn more →</span>
                </Link>
              )
            })}
          </div>
          {/* 11+ callout */}
          <div className="mt-8 bg-[#f5f3ff] rounded-3xl border border-[#ddd6fe] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex-1">
              <p className="text-xs font-semibold text-[#7C3AED] uppercase tracking-widest mb-2">11+ &amp; Grammar School Preparation</p>
              <h3 className="font-bold text-[#1d1d1f] text-lg mb-1">Preparing for the 11+?</h3>
              <p className="text-sm text-[#636366] leading-relaxed max-w-lg">
                The four subjects directly mirror the 11+ exam structure used by grammar schools in England.
                Eduentry gives you a real benchmark — standardised scores, not just right and wrong.
              </p>
            </div>
            <div className="flex gap-3 flex-shrink-0 flex-wrap">
              <Link href="/11-plus" className="bg-[#7C3AED] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#6D28D9] transition-colors whitespace-nowrap">
                11+ guide →
              </Link>
              <Link href="/grammar-schools" className="border border-[#ddd6fe] text-[#7C3AED] px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#f5f3ff] transition-colors whitespace-nowrap">
                Grammar schools →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Methodology ───────────────────────────────────────────────────── */}
      <section id="methodology" className="bg-[#f5f5f7] py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs font-medium text-[#636366] uppercase tracking-[0.15em] mb-5">The science behind the score</p>
            <h2 className="text-4xl sm:text-6xl font-bold text-[#1d1d1f] tracking-tight mb-4">
              Built on the same science as
              <br />international assessments.
            </h2>
            <p className="text-[#636366] max-w-2xl mx-auto text-lg">
              Eduentry uses the same psychometric models that power PISA, GCSE and SAT —
              so your child&apos;s results are directly comparable to international standards.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: '2-Parameter IRT Model',
                desc: 'Each question has a calibrated difficulty and discrimination value. Scores reflect the difficulty of questions answered correctly — not just the raw count.',
                tag: 'Used in PISA · SAT · GCSE',
                color: '#4F46E5',
              },
              {
                title: 'Real-time Adaptive Algorithm',
                desc: 'Questions are selected using Fisher Information to maximise measurement precision. Each answer updates the ability estimate and selects the optimal next question.',
                tag: 'Computerised Adaptive Testing',
                color: '#0F766E',
              },
              {
                title: 'International Benchmarking',
                desc: "Scores use the same mean-100, SD-15 scale as PISA. Results are mapped to UK National Curriculum, US grade expectations, PISA proficiency tiers, and IB readiness.",
                tag: 'UK · US · PISA · IB',
                color: '#7C3AED',
              },
            ].map(({ title, desc, tag, color }) => (
              <div key={title} className="bg-white rounded-3xl border border-[#d2d2d7] p-7">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center mb-5" style={{ background: color + '18' }}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="font-bold text-[#1d1d1f] mb-3">{title}</h3>
                <p className="text-sm text-[#636366] leading-relaxed mb-5">{desc}</p>
                <span className="inline-block text-[11px] font-semibold px-3 py-1 rounded-full" style={{ color, background: color + '18' }}>
                  {tag}
                </span>
              </div>
            ))}
          </div>

          {/* Score guide */}
          <div className="mt-6 bg-white rounded-3xl border border-[#d2d2d7] p-7">
            <h3 className="font-bold text-[#1d1d1f] mb-6 text-center text-lg">What the score means</h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { range: '70–84',   label: 'Needs Support',  color: '#B91C1C', bg: '#fef2f2' },
                { range: '85–94',   label: 'Below Average',  color: '#C2410C', bg: '#fff7ed' },
                { range: '95–109',  label: 'Average',        color: '#A16207', bg: '#fefce8' },
                { range: '110–119', label: 'Above Average',  color: '#15803D', bg: '#f0fdf4' },
                { range: '120–130', label: 'Exceptional',    color: '#1D4ED8', bg: '#eff6ff' },
              ].map(({ range, label, color, bg }) => (
                <div key={range} className="rounded-2xl p-3 text-center" style={{ background: bg }}>
                  <div className="text-sm font-bold" style={{ color }}>{range}</div>
                  <div className="text-xs text-[#636366] mt-0.5">{label}</div>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-[#636366] text-center mt-4">
              68% of children score between 85–115 (within 1 standard deviation of the mean)
            </p>
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs font-medium text-[#636366] uppercase tracking-[0.15em] mb-5">Academic Assessment · Simple to start</p>
            <h2 className="text-4xl sm:text-6xl font-bold text-[#1d1d1f] tracking-tight mb-4">
              From signup to results
              <br />in an hour.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Create a free account',
                desc: "Register as a parent and add your child's name and date of birth. The assessment automatically adapts to their exact age.",
              },
              {
                step: '02',
                title: 'Your child takes 4 adaptive tests',
                desc: '60 questions across four subjects, taken at home at their own pace. Each question adapts — harder for correct answers, easier for wrong ones.',
              },
              {
                step: '03',
                title: 'See the global context',
                desc: 'Standardised scores, international benchmarks across UK, US, PISA and IB frameworks, AI-generated recommendations, and a printable report.',
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-[#f5f5f7] rounded-3xl p-8">
                <div aria-hidden="true" className="text-5xl font-bold text-[#86868b] leading-none mb-5 select-none">{step}</div>
                <h3 className="font-bold text-[#1d1d1f] text-lg mb-3">{title}</h3>
                <p className="text-[#636366] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <CtaLink
              href="/academic-assessment"
              label="how_it_works_cta"
              className="inline-block bg-[#4F46E5] text-white px-10 py-4 rounded-full text-sm font-semibold hover:bg-[#4338CA] transition-colors"
            >
              Start free assessment →
            </CtaLink>
          </div>
        </div>
      </section>

      {/* ── Internship section ───────────────────────────────────────────── */}
      <section id="internship" className="bg-[#f5f5f7] py-32">
        <div className="max-w-6xl mx-auto px-6">

          {/* Header */}
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-medium text-[#4F46E5] uppercase tracking-[0.15em] bg-[#eef2ff] border border-[#c7d2fe] px-3 py-1.5 rounded-full mb-5">
              Internship Assessment · New
            </span>
            <h2 className="text-4xl sm:text-6xl font-bold text-[#1d1d1f] tracking-tight mb-5 leading-tight">
              Find your internship readiness.
            </h2>
            <p className="text-[#636366] text-lg max-w-2xl mx-auto leading-relaxed">
              A 34-question adaptive assessment for high school students aged 14+. Discover your aptitude,
              domain strengths, workplace skills, and ideal career track — with a personalised AI report.
            </p>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Create a free student account',
                desc: 'Register yourself or accept a parent invite. Fill in your school, year group, career track preferences, and a short personal statement about your goals.',
              },
              {
                step: '02',
                title: 'Complete 4 assessment phases',
                desc: 'General aptitude, domain knowledge, workplace skills (SJT), and interest profile — 34 adaptive questions in total. Fully resumable, takes around 20 minutes.',
              },
              {
                step: '03',
                title: 'Receive your readiness report',
                desc: 'Get your internship-ready tier, an AI-generated summary of your strengths, and personalised phase insights across aptitude, domain, and workplace skills.',
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-white rounded-3xl border border-[#d2d2d7] p-8">
                <div aria-hidden="true" className="text-5xl font-bold text-[#86868b] leading-none mb-5 select-none">{step}</div>
                <h3 className="font-bold text-[#1d1d1f] text-lg mb-3">{title}</h3>
                <p className="text-[#636366] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          {/* Track pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {[
              { label: 'Technology', color: '#4F46E5' },
              { label: 'Business', color: '#0F766E' },
              { label: 'Data Analytics', color: '#7C3AED' },
              { label: 'Digital Marketing', color: '#BE185D' },
            ].map(({ label, color }) => (
              <span
                key={label}
                className="text-xs font-semibold px-4 py-2 rounded-full border"
                style={{ color, background: color + '12', borderColor: color + '33' }}
              >
                {label}
              </span>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="https://eduentry.ai/en"
              className="inline-block bg-[#4F46E5] text-white px-10 py-4 rounded-full text-sm font-semibold hover:bg-[#4338CA] transition-colors"
            >
              Learn about the programme →
            </a>
          </div>

        </div>
      </section>

      {/* ── Personality section ──────────────────────────────────────────── */}
      <section id="personality" className="bg-white py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-medium text-[#D97706] uppercase tracking-[0.15em] bg-[#fffbeb] border border-[#fde68a] px-3 py-1.5 rounded-full mb-5">
              Personality Assessment · Ages 6–20
            </span>
            <h2 className="text-4xl sm:text-6xl font-bold text-[#1d1d1f] tracking-tight mb-5 leading-tight">
              Discover your child&apos;s character strengths.
            </h2>
            <p className="text-[#636366] text-lg max-w-2xl mx-auto leading-relaxed">
              Based on the VIA Character Strengths framework — the most extensively peer-reviewed positive psychology instrument in the world. A free parent-rated survey that maps 24 traits across 6 virtues and generates a personalised AI growth report.
            </p>
          </div>

          {/* 6 virtue cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
            {[
              { label: 'Wisdom',         traits: ['Curiosity', 'Creativity', 'Love of Learning', 'Perspective', 'Judgment'],         color: '#3B82F6', bg: '#eff6ff' },
              { label: 'Courage',        traits: ['Bravery', 'Perseverance', 'Honesty', 'Zest'],                                     color: '#F97316', bg: '#fff7ed' },
              { label: 'Humanity',       traits: ['Love', 'Kindness', 'Social Intelligence'],                                        color: '#EC4899', bg: '#fdf2f8' },
              { label: 'Justice',        traits: ['Teamwork', 'Fairness', 'Leadership'],                                             color: '#14B8A6', bg: '#f0fdfa' },
              { label: 'Temperance',     traits: ['Forgiveness', 'Humility', 'Prudence', 'Self-Regulation'],                         color: '#8B5CF6', bg: '#f5f3ff' },
              { label: 'Transcendence',  traits: ['Gratitude', 'Hope', 'Humour', 'Appreciation of Beauty', 'Spirituality'],          color: '#D97706', bg: '#fffbeb' },
            ].map(({ label, traits, color, bg }) => (
              <div key={label} className="rounded-2xl p-4 border" style={{ background: bg, borderColor: color + '44' }}>
                <div className="font-bold text-sm text-[#1d1d1f] mb-2">{label}</div>
                <div className="space-y-0.5">
                  {traits.map(t => (
                    <div key={t} className="text-[11px] text-[#636366] leading-tight">{t}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* What you get */}
          <div className="bg-[#fffbeb] rounded-3xl border border-[#fde68a] p-8 flex flex-col sm:flex-row gap-8 mb-8">
            <div className="flex-1">
              <p className="text-xs font-semibold text-[#D97706] uppercase tracking-widest mb-3">What the report includes</p>
              <ul className="space-y-2">
                {[
                  'Top 5 signature character strengths with detailed descriptions',
                  'Growth areas — the 5 traits with most development potential',
                  'AI-generated personalised activities for each strength',
                  'Virtue profile breakdown across all 6 categories',
                  'Comparison baseline for tracking change over time',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#92400e]">
                    <svg className="w-4 h-4 text-[#D97706] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-center items-start sm:items-center gap-3 flex-shrink-0">
              <Link href="/personality-assessment" className="bg-[#D97706] text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-[#B45309] transition-colors whitespace-nowrap">
                Discover your child&apos;s strengths →
              </Link>
              <Link href="/sample-report/personality" className="text-sm font-semibold text-[#92400e] hover:text-[#B45309] hover:underline underline-offset-2">
                See a sample report →
              </Link>
              <p className="text-xs text-[#92400e] text-center">Parent-rated · 15 minutes · Free</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── What you get ─────────────────────────────────────────────────── */}
      <section className="bg-[#1d1d1f] py-32">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-medium text-[#a1a1a7] uppercase tracking-[0.15em] text-center mb-14">What you get</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Academic */}
            <div className="bg-[#2d2d2f] rounded-3xl border border-[#424245] p-8">
              <p className="text-[10px] text-[#a1a1a7] font-semibold uppercase tracking-wider mb-5">Academic Assessment</p>
              <ul className="space-y-3">
                {[
                  'Standardised score on an 85–130 scale',
                  'Percentile ranking by exact age',
                  'Per-subject breakdown across 4 subjects',
                  'International benchmarks — UK, US, PISA, IB',
                  'AI-generated study recommendations',
                  'Printable full report',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#a1a1a7]">
                    <svg className="w-4 h-4 text-[#4F46E5] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 pt-6 border-t border-[#424245] flex flex-wrap items-center gap-x-5 gap-y-3">
                <CtaLink href="/academic-assessment" label="what_you_get_academic" className="bg-[#4F46E5] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#4338CA] transition-colors">
                  Start free →
                </CtaLink>
                <Link href="/sample-report" className="text-sm font-semibold text-[#a1a1a7] hover:text-white transition-colors">
                  See a sample report →
                </Link>
              </div>
            </div>

            {/* Personality */}
            <div className="bg-[#fffbeb] rounded-3xl border border-[#fde68a] p-8">
              <p className="text-[10px] text-[#D97706] font-semibold uppercase tracking-wider mb-5">Personality Assessment</p>
              <ul className="space-y-3">
                {[
                  'Top 5 signature character strengths',
                  'Growth areas — 5 traits with most development potential',
                  'AI-generated personalised development activities',
                  'Virtue profile across all 6 categories',
                  'Based on the VIA Character Strengths framework',
                  'Retake every 6–12 months to track growth',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#92400e]">
                    <svg className="w-4 h-4 text-[#D97706] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 pt-6 border-t border-[#fde68a]">
                <Link href="/personality-assessment" className="bg-[#D97706] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#B45309] transition-colors inline-block">
                  Discover your child&apos;s strengths →
                </Link>
              </div>
            </div>

            {/* Internship */}
            <div className="bg-[#eef2ff] rounded-3xl border border-[#c7d2fe] p-8">
              <p className="text-[10px] text-[#4F46E5] font-semibold uppercase tracking-wider mb-5">Internship Assessment</p>
              <ul className="space-y-3">
                {[
                  'Readiness tier — Internship Ready / Developing / Needs Support',
                  'AI-generated career summary paragraph',
                  'Per-phase insights — aptitude, domain, workplace skills',
                  'Career track match across 4 tracks',
                  'Personalised strengths and growth areas',
                  'Report you can reference in university applications',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#636366]">
                    <svg className="w-4 h-4 text-[#4F46E5] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 pt-6 border-t border-[#c7d2fe]">
                <a href="https://eduentry.ai/en" className="bg-[#1d1d1f] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#2d2d2f] transition-colors inline-block">
                  Learn more →
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section className="py-32 bg-[#f5f5f7]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl sm:text-6xl font-bold text-[#1d1d1f] tracking-tight">Questions.</h2>
          </div>
          <div className="space-y-2">
            {[
              { q: 'Is Eduentry free to use?', a: "Yes, completely free. No subscriptions, hidden fees, or premium tiers. Create a free account, add your child's profile, and start the assessment at no cost." },
              { q: 'What subjects does the academic assessment cover?', a: "English (reading comprehension, grammar, vocabulary), Mathematics (arithmetic, algebra, geometry, problem-solving), Verbal Reasoning (analogies, classifications, sequences), and Non-Verbal Reasoning (patterns, spatial reasoning, matrices). Each subject has 15 adaptive questions." },
              { q: 'What is a percentile ranking?', a: "A percentile ranking shows how your child compares to all other children of the same age. A score in the 80th percentile means your child performed better than 80% of children at that age level. Eduentry uses a standardised scale with a mean of 100 and a standard deviation of 15 — the same scale used by PISA and most professional assessments." },
              { q: 'What is the internship assessment?', a: "A separate 34-question adaptive assessment for high school students aged 14+. It evaluates general aptitude, domain knowledge, workplace skills, and interest profile across four career tracks: Technology, Business, Data Analytics, and Digital Marketing. Results include a personalised readiness report and AI-generated career insights." },
              { q: 'Can I use Eduentry to prepare for the 11+?', a: "Yes. The four subjects — English, Mathematics, Verbal Reasoning, and Non-Verbal Reasoning — directly mirror the 11+ exam structure used by grammar schools in England. Eduentry gives you a standardised score and percentile ranking so you know exactly where your child stands before sitting the real exam." },
              { q: 'What score is considered good?', a: "A score of 100 is exactly average. 95–109 is the average range, 110–119 is Above Average, and 120+ is Exceptional. For 11+ grammar school entry, competitive scores are typically 115 and above — though the most selective schools in areas like London require 127+. The full score guide is shown in the Methodology section." },
              { q: 'How long does each assessment take?', a: "The academic assessment is 60 questions across 4 subjects — most children complete it within an hour. The internship assessment is 34 questions — most students finish in around 20 minutes. Progress is automatically saved so both can be paused and resumed at any time." },
              { q: 'How does the adaptive technology work?', a: "Eduentry uses 2-Parameter Logistic (2PL) Item Response Theory with MAP estimation — the same model used in PISA, GCSE, and SAT. After each answer, the system updates its estimate of the student's ability and selects the next question to maximise measurement precision." },
              { q: 'Can I add more than one child?', a: "Yes. A single parent account supports multiple child profiles. Each child has their own assessment history, scores, and personalised recommendations. There is no limit on the number of children you can add." },
              { q: "Is my data private?", a: "Yes. All data is stored securely with row-level security — only you can access your results. We do not sell or share data with any third parties. The service is fully GDPR-compliant." },
              { q: 'What is the personality assessment?', a: "A free parent-rated survey based on the VIA Character Strengths framework — the most peer-reviewed positive psychology instrument in the world. Parents rate 24 character traits across 6 virtues (Wisdom, Courage, Humanity, Justice, Temperance, Transcendence). An AI-generated report identifies your child's top strengths, growth areas, and personalised development activities. Suitable for ages 6–20." },
            ].map(({ q, a }) => (
              <details key={q} className="group bg-white border border-[#d2d2d7] rounded-2xl overflow-hidden">
                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer font-medium text-[#1d1d1f] text-sm select-none list-none">
                  {q}
                  <svg className="w-4 h-4 text-[#636366] flex-shrink-0 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-6 pb-5 text-sm text-[#636366] leading-relaxed border-t border-[#f5f5f7] pt-4">
                  {a}
                </div>
              </details>
            ))}
          </div>
          <p className="text-center text-xs text-[#636366] mt-8">
            Want to understand the scoring methodology?{' '}
            <Link href="/methodology" className="text-[#4F46E5] hover:underline font-medium">
              Read how Eduentry works →
            </Link>
          </p>
        </div>
      </section>

      {/* ── Blog ─────────────────────────────────────────────────────────── */}
      <section className="py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#1d1d1f] tracking-tight">Latest from the blog</h2>
            <Link href="/blog" className="text-xs font-semibold text-[#4F46E5] hover:underline">View all →</Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group border border-[#d2d2d7] rounded-3xl p-6 hover:border-[#4F46E5] hover:shadow-sm transition-all flex flex-col bg-white"
              >
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {post.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="text-[11px] font-semibold text-[#4F46E5] bg-[#eef2ff] rounded-full px-2.5 py-0.5">{tag}</span>
                  ))}
                </div>
                <h3 className="font-semibold text-[#1d1d1f] text-sm leading-snug mb-3 group-hover:text-[#4F46E5] transition-colors flex-1">
                  {post.shortTitle}
                </h3>
                <div className="text-xs text-[#636366]">{post.readTime}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="bg-[#1d1d1f] py-32 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center bg-[#2d2d2f] rounded-3xl border border-[#424245] p-10 flex flex-col items-center">
            <p className="text-[10px] text-[#a1a1a7] font-semibold uppercase tracking-widest mb-4">Academic Assessment</p>
            <h2 className="text-2xl font-bold text-white mb-3">Discover where your child stands — globally.</h2>
            <p className="text-[#a1a1a7] text-sm mb-8">Full international context in an hour.</p>
            <CtaLink
              href="/academic-assessment"
              label="bottom_cta_academic"
              className="bg-[#4F46E5] text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-[#4338CA] transition-colors"
            >
              Start free assessment →
            </CtaLink>
          </div>
          <div className="text-center bg-[#fffbeb] rounded-3xl border border-[#fde68a] p-10 flex flex-col items-center">
            <p className="text-[10px] text-[#D97706] font-semibold uppercase tracking-widest mb-4">Personality Assessment</p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] mb-3">Uncover your child&apos;s character strengths.</h2>
            <p className="text-[#92400e] text-sm mb-8">AI-powered VIA strengths report in 15 minutes.</p>
            <Link
              href="/personality-assessment"
              className="bg-[#D97706] text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-[#B45309] transition-colors"
            >
              Discover your child&apos;s strengths →
            </Link>
          </div>
          <div className="text-center bg-[#eef2ff] rounded-3xl border border-[#c7d2fe] p-10 flex flex-col items-center">
            <p className="text-[10px] text-[#4F46E5] font-semibold uppercase tracking-widest mb-4">Internship Assessment</p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] mb-3">Find your student&apos;s internship readiness.</h2>
            <p className="text-[#636366] text-sm mb-8">Personalised report and AI insights in 20 minutes.</p>
            <a
              href="https://eduentry.ai/en"
              className="bg-[#1d1d1f] text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-[#2d2d2f] transition-colors"
            >
              Learn about the programme →
            </a>
          </div>
        </div>
      </section>

      <PublicFooter />
    </main>
  )
}
