import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import CtaLink from '@/components/ui/CtaLink'
import { AuthorByline } from '@/components/blog/Author'

const BASE = 'https://eduentry.com'
const CANONICAL = `${BASE}/verbal-reasoning-test`

export const metadata: Metadata = {
  title: { absolute: 'Free Verbal Reasoning Test (Ages 6–18) | Eduentry' },
  description:
    'Free verbal reasoning practice test for children ages 6–18. Analogies, codes, sequences — adaptive difficulty. Instant standardised score and percentile rank.',
  keywords:
    'verbal reasoning test, verbal reasoning practice test, verbal reasoning test online, free verbal reasoning test, verbal reasoning test children, VR test 11 plus, verbal reasoning score',
  alternates: { canonical: CANONICAL, languages: { 'en-GB': CANONICAL, 'x-default': CANONICAL } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: 'Free Verbal Reasoning Practice Test (Ages 6–18) | Eduentry',
    description:
      'Adaptive verbal reasoning test for ages 6–18. Analogies, word codes, sequences, logical deduction. Instant SAS score (mean 100, SD 15) and UK percentile rank.',
    url: CANONICAL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Verbal Reasoning Practice Test (Ages 6–18) | Eduentry',
    description:
      'Free adaptive verbal reasoning test for ages 6–18. Instant SAS score and UK percentile rank. No subscription.',
    images: [`${BASE}/opengraph-image`],
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Verbal Reasoning Test', item: CANONICAL },
  ],
}

const APP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Eduentry Verbal Reasoning Test',
  description:
    'Free adaptive verbal reasoning test for children aged 6–18. Covers analogies, word codes, sequences, logical deduction and classification. Delivers a standardised score (mean 100, SD 15) and UK percentile rank.',
  url: CANONICAL,
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', availability: 'https://schema.org/InStock' },
  featureList: 'Adaptive testing (IRT), Standardised score (mean 100 SD 15), UK percentile rank, Analogies, Word codes, Sequences, Logical deduction, Classification',
  audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
  provider: { '@id': `${BASE}/#organization` },
}

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is verbal reasoning?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Verbal reasoning is the ability to understand and reason using concepts expressed in words. It goes beyond reading comprehension — it tests the ability to identify patterns in language, understand word relationships, and apply logical rules to words and language structures. It is assessed in the 11+ grammar school exam, CAT4, and cognitive ability tests used by independent schools worldwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What question types are in a verbal reasoning test?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Common verbal reasoning question types include: (1) Word analogies — "cat is to kitten as dog is to..."; (2) Word codes — if CAT = 3-1-20, what is DOG?; (3) Odd one out — which word does not belong?; (4) Word sequences — what comes next in the pattern?; (5) Logical deduction — if all A are B and all B are C, what can we conclude?; (6) Hidden words — a word is hidden across two adjacent words in a sentence. Eduentry covers all of these question types.',
      },
    },
    {
      '@type': 'Question',
      name: 'At what age should a child take a verbal reasoning test?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Verbal reasoning ability develops throughout childhood. Eduentry\'s verbal reasoning assessment is designed for ages 6–18, with question difficulty automatically calibrated to the child\'s ability level. For 11+ preparation, most families start practising verbal reasoning in Year 4 or 5 (ages 8–10). For general cognitive benchmarking or tracking intellectual development, verbal reasoning tests can be taken from age 6 onwards.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a good verbal reasoning test score?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Eduentry scores verbal reasoning on the standardised scale used by GL Assessment and CAT4 (mean 100, SD 15). Average ability corresponds to a score of 95–110. For 11+ grammar school entry, most schools require VR scores of 111–121+. A score of 120 or above places a child in approximately the top 10% nationally, which is competitive for selective schools in almost any area.',
      },
    },
    {
      '@type': 'Question',
      name: 'How can I improve my child\'s verbal reasoning score?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The most effective approaches to improving verbal reasoning are: (1) Extensive reading — wide vocabulary is the foundation of verbal reasoning ability; (2) Practising question-type drills — spend focused time on each of the main question types; (3) Reviewing errors — understanding why a code or analogy answer was wrong is more valuable than completing more questions; (4) Using adaptive practice like Eduentry — adaptive testing targets the difficulty level where your child\'s score is most sensitive to improvement, making each session more efficient than a fixed-difficulty practice paper.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is verbal reasoning the same as reading comprehension?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Reading comprehension tests whether a child can understand a text. Verbal reasoning tests whether a child can apply abstract logical rules to language — such as identifying how words relate to each other, following letter or number codes, and spotting patterns in word sequences. Verbal reasoning is a stronger predictor of academic potential than comprehension alone, which is why it features prominently in the 11+ and cognitive ability tests like CAT4.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Eduentry\'s verbal reasoning test count for the actual 11+?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No — Eduentry is a diagnostic practice tool, not an official examination. Its standardised score (mean 100, SD 15) is on the same scale as GL Assessment SAS scores and CAT4 results, so it is directly interpretable alongside official results. It is designed to show you where your child stands before the real exam, so you can direct preparation effort to the areas with the most room for improvement.',
      },
    },
  ],
}

const QUESTION_TYPES = [
  {
    type: 'Word Analogies',
    example: '"cat is to kitten as dog is to ___"',
    desc: 'Tests the ability to identify the relationship between two words and apply it to a second pair.',
    icon: '🔗',
  },
  {
    type: 'Word Codes',
    example: 'If CAT = 3-1-20, what is DOG?',
    desc: 'Applies a cipher or letter-number conversion to encode and decode words.',
    icon: '🔑',
  },
  {
    type: 'Odd One Out',
    desc: 'Identifies which word in a group does not share a category or pattern with the others.',
    example: '"apple, orange, banana, potato, grape"',
    icon: '🔍',
  },
  {
    type: 'Word Sequences',
    desc: 'Follows a pattern across a series of words or letters to find the next term.',
    example: '"AB, CD, EF, GH, ___"',
    icon: '➡️',
  },
  {
    type: 'Logical Deduction',
    desc: 'Applies if-then logic rules to reach a valid conclusion from a set of premises.',
    example: '"All birds have wings. All eagles are birds. Therefore..."',
    icon: '🧠',
  },
  {
    type: 'Hidden Words',
    desc: 'Finds a word hidden at the boundary between two adjacent words in a sentence.',
    example: '"The car rotated slowly" contains "ROTATE" across "car" and "rotated".',
    icon: '🔎',
  },
]

export default function VerbalReasoningTestPage() {
  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      <PublicNav />

      <main className="max-w-4xl mx-auto px-6 py-16">

        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-10">
          <Link href="/" className="hover:text-gray-700">Home</Link>
          <span className="mx-2">›</span>
          <span className="text-gray-700">Verbal Reasoning Test</span>
        </nav>

        {/* Hero */}
        <section className="mb-20">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 rounded-full px-4 py-1.5 text-sm font-medium mb-6 border border-indigo-100">
            Free · Adaptive · Ages 6–18
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            Free Verbal Reasoning Practice Test{' '}
            <span className="text-indigo-600">for Children Ages 6–18</span>
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed mb-5 max-w-2xl">
            Eduentry&rsquo;s verbal reasoning test adapts to your child&rsquo;s ability in real time, covering all
            six core question types — analogies, word codes, sequences, odd one out, logical deduction, and
            hidden words. The result is a{' '}
            <strong className="text-gray-700">standardised score (mean 100, SD 15)</strong> and UK percentile rank
            that is directly comparable to GL Assessment and CAT4 scores.
          </p>
          <div className="mb-6">
            <AuthorByline />
          </div>
          <div className="flex flex-wrap gap-3 mb-8">
            <CtaLink href="/academic-assessment" label="vr_test_hero_cta" className="bg-indigo-600 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-100">
              Start free verbal reasoning test
            </CtaLink>
            <Link href="/sample-report" className="text-indigo-600 px-7 py-3.5 rounded-xl font-semibold hover:bg-indigo-50 transition-colors border border-indigo-200">
              See sample report
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-gray-400">
            <span>15 adaptive questions</span>
            <span className="hidden sm:inline">·</span>
            <span>~10–15 minutes</span>
            <span className="hidden sm:inline">·</span>
            <span>Instant SAS score</span>
            <span className="hidden sm:inline">·</span>
            <span>Ages 6–18</span>
          </div>
        </section>

        {/* What is verbal reasoning */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">What Is Verbal Reasoning?</h2>
          <p className="text-gray-500 mb-5 leading-relaxed">
            Verbal reasoning is the capacity to understand and reason using language — not just to read or
            spell, but to identify abstract relationships between words, apply logical rules, and spot patterns.
            It measures a form of intelligence that is relatively independent of school-taught English skills.
          </p>
          <p className="text-gray-500 mb-5 leading-relaxed">
            Verbal reasoning is assessed in:
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-5">
            {[
              { label: '11+ Grammar School Exam', detail: 'One of the two core reasoning subjects in both GL Assessment and CEM 11+ papers across England.', border: 'border-indigo-100 bg-indigo-50/40' },
              { label: "CAT4 (Cognitive Abilities Test)", detail: 'The Verbal Reasoning Battery is one of four batteries in the CAT4 — used by over 3,500 UK schools.', border: 'border-blue-100 bg-blue-50/40' },
              { label: 'ISEB Pre-Tests', detail: 'Independent school pre-tests at age 11 include verbal reasoning as a core component.', border: 'border-purple-100 bg-purple-50/40' },
              { label: 'International Assessments', detail: 'Many international schools use verbal reasoning as part of admissions testing for academic programmes.', border: 'border-emerald-100 bg-emerald-50/40' },
            ].map(({ label, detail, border }) => (
              <div key={label} className={`rounded-xl border p-4 ${border}`}>
                <div className="font-semibold text-gray-900 text-sm mb-1">{label}</div>
                <p className="text-xs text-gray-500 leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Question types */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">The Six Core Verbal Reasoning Question Types</h2>
          <p className="text-gray-500 mb-8">
            Eduentry covers all six question types that appear in GL Assessment, CEM, and CAT4 verbal reasoning batteries.
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {QUESTION_TYPES.map(({ type, example, desc, icon }) => (
              <div key={type} className="rounded-2xl border border-gray-100 p-5 hover:border-indigo-200 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{icon}</span>
                  <h3 className="font-bold text-gray-900">{type}</h3>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed mb-2">{desc}</p>
                <div className="bg-gray-50 rounded-lg px-3 py-2 text-xs font-mono text-gray-600">{example}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Scoring */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">What Score Does Your Child Get?</h2>
          <p className="text-gray-500 mb-6 leading-relaxed">
            After completing 15 adaptive verbal reasoning questions, Eduentry produces a{' '}
            <strong className="text-gray-700">standardised score (SAS)</strong> using the same mean-100,
            SD-15 scale as GL Assessment and CAT4. You also receive a UK percentile rank — showing what
            percentage of same-age peers score lower — and a subject-level breakdown.
          </p>
          <div className="grid sm:grid-cols-3 gap-5 mb-5">
            {[
              { label: '70–84', title: 'Below average', color: 'bg-red-50 border-red-100 text-red-700', pct: 'Below 16th percentile' },
              { label: '85–94', title: 'Below average', color: 'bg-amber-50 border-amber-100 text-amber-700', pct: '16th–37th percentile' },
              { label: '95–109', title: 'Average', color: 'bg-blue-50 border-blue-100 text-blue-700', pct: '37th–63rd percentile' },
              { label: '110–119', title: 'Above average', color: 'bg-indigo-50 border-indigo-100 text-indigo-700', pct: '75th–90th percentile' },
              { label: '120+', title: 'Exceptional', color: 'bg-emerald-50 border-emerald-100 text-emerald-700', pct: '90th percentile +' },
            ].map(({ label, title, color, pct }) => (
              <div key={label} className={`rounded-xl border p-4 ${color.split(' ').slice(0, 2).join(' ')}`}>
                <div className={`font-mono font-bold text-lg mb-0.5 ${color.split(' ')[2]}`}>{label}</div>
                <div className="font-semibold text-gray-900 text-sm mb-0.5">{title}</div>
                <div className="text-xs text-gray-500">{pct}</div>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500">
            For the full score-to-percentile conversion table, see the{' '}
            <Link href="/methodology" className="text-indigo-600 hover:underline font-medium">methodology page</Link> or{' '}
            <Link href="/11-plus/sas-scores" className="text-indigo-600 hover:underline font-medium">SAS scores guide</Link>.
          </p>
        </section>

        {/* Ages */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Verbal Reasoning by Age Group</h2>
          <p className="text-gray-500 mb-7 leading-relaxed">
            Verbal reasoning ability develops in predictable stages. Here is what to expect at each age and when
            to start practising:
          </p>
          <div className="space-y-4">
            {[
              {
                age: 'Ages 6–8',
                label: 'Foundation skills',
                desc: 'Simple word sorting, basic analogies (big/small, hot/cold), and vocabulary classification. Focus on reading widely and building vocabulary breadth.',
                action: 'Baseline assessment: take an Eduentry test to see where your child naturally sits.',
              },
              {
                age: 'Ages 9–10',
                label: 'Core 11+ preparation',
                desc: 'All six question types are age-appropriate. This is the optimal window to start structured verbal reasoning practice for 11+ preparation.',
                action: 'Begin systematic question-type practice. Take Eduentry monthly to track progress.',
              },
              {
                age: 'Ages 11–13',
                label: 'CAT4 and secondary assessment',
                desc: 'Verbal reasoning is assessed in CAT4 at school entry and in selective secondary school admissions. Scores now inform setting and subject choice.',
                action: 'Use Eduentry to understand your CAT4 Verbal Reasoning Battery context.',
              },
              {
                age: 'Ages 14–18',
                label: 'Academic potential and university prep',
                desc: 'Verbal reasoning remains relevant for critical thinking, university entrance exams, and many employer aptitude tests (UKCAT, BMAT, graduate assessments).',
                action: 'Use Eduentry as a diagnostic to identify language-reasoning strengths for academic planning.',
              },
            ].map(({ age, label, desc, action }) => (
              <div key={age} className="rounded-2xl border border-gray-100 p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-indigo-100 text-indigo-700 rounded-lg px-3 py-1.5 text-xs font-bold flex-shrink-0 mt-0.5">{age}</div>
                  <div>
                    <div className="font-bold text-gray-900 mb-1">{label}</div>
                    <p className="text-sm text-gray-500 leading-relaxed mb-2">{desc}</p>
                    <p className="text-xs text-indigo-600 font-medium">→ {action}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
          <div className="space-y-2">
            {FAQ_SCHEMA.mainEntity.map(({ name, acceptedAnswer }) => (
              <details key={name} className="group border border-gray-100 rounded-xl overflow-hidden">
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none select-none hover:bg-gray-50 transition-colors">
                  <span className="font-semibold text-gray-900 pr-4">{name}</span>
                  <svg className="w-4 h-4 text-gray-400 flex-shrink-0 group-open:rotate-180 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5 pt-1 border-t border-gray-50">
                  <p className="text-sm text-gray-500 leading-relaxed">{acceptedAnswer.text}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Related */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Resources</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { href: '/11-plus/verbal-reasoning', label: '11+ Verbal Reasoning Guide', desc: 'Deep guide to VR for 11+ preparation: all question types, GL vs CEM differences, and scoring', accent: 'text-indigo-600', border: 'border-indigo-100' },
              { href: '/non-verbal-reasoning-test', label: 'Free Non-Verbal Reasoning Test', desc: 'Companion test: patterns, matrices and spatial reasoning — the other core reasoning subject', accent: 'text-indigo-600', border: 'border-indigo-100' },
              { href: '/11-plus-assessment', label: 'Full 11+ Assessment', desc: 'Complete 11+ assessment: VR, NVR, English and Maths in a single session with one overall score', accent: 'text-indigo-600', border: 'border-indigo-100' },
              { href: '/', label: 'All Assessments — Eduentry Home', desc: 'Academic, personality, and internship assessments for children aged 6–20', accent: 'text-indigo-600', border: 'border-indigo-100' },
            ].map(({ href, label, desc, accent, border }) => (
              <Link key={href} href={href} className={`border ${border} rounded-2xl p-5 hover:shadow-sm transition-all`}>
                <div className={`text-xs font-semibold mb-1 ${accent}`}>Resource</div>
                <div className="font-bold text-gray-900 mb-1">{label}</div>
                <div className="text-sm text-gray-500">{desc}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-indigo-600 rounded-2xl p-10 sm:p-12">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold text-white mb-3">Test your child&rsquo;s verbal reasoning now</h2>
            <p className="text-indigo-200 mb-8 text-lg leading-relaxed">
              15 adaptive verbal reasoning questions. Instant SAS score (mean 100, SD 15) and UK percentile rank.
              Free for all ages 6–18 — no subscription, no account required.
            </p>
            <div className="flex flex-wrap gap-3">
              <CtaLink href="/academic-assessment" label="vr_test_bottom_cta" className="bg-white text-indigo-600 px-7 py-3.5 rounded-xl font-semibold hover:bg-indigo-50 transition-colors">
                Start verbal reasoning test
              </CtaLink>
              <Link href="/" className="text-indigo-200 px-7 py-3.5 rounded-xl font-semibold hover:text-white hover:bg-indigo-700 transition-colors border border-indigo-500">
                Back to home
              </Link>
            </div>
          </div>
        </section>

      </main>

      <PublicFooter />
    </div>
  )
}
