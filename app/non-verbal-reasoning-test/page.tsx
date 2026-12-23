import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import CtaLink from '@/components/ui/CtaLink'
import { AuthorByline } from '@/components/blog/Author'

const BASE = 'https://eduentry.com'
const CANONICAL = `${BASE}/non-verbal-reasoning-test`

export const metadata: Metadata = {
  title: { absolute: 'Free Non-Verbal Reasoning Test Online | Eduentry' },
  description:
    'Free non-verbal reasoning test, ages 6–18. Patterns, matrices, sequences and spatial reasoning. Instant SAS score (mean 100, SD 15) and UK percentile rank.',
  keywords:
    'non verbal reasoning test, non-verbal reasoning test online, non-verbal reasoning practice, NVR test free, non verbal reasoning children, 11 plus non verbal reasoning, NVR score',
  alternates: { canonical: CANONICAL, languages: { 'en-GB': CANONICAL, 'x-default': CANONICAL } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: 'Free Non-Verbal Reasoning Test Online | Eduentry',
    description:
      'Adaptive non-verbal reasoning test for ages 6–18. Patterns, matrices, sequences, spatial rotation. Instant SAS score (mean 100, SD 15) and UK percentile rank.',
    url: CANONICAL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Non-Verbal Reasoning Test Online | Eduentry',
    description:
      'Free adaptive non-verbal reasoning test for ages 6–18. Instant SAS score and UK percentile. No subscription.',
    images: [`${BASE}/opengraph-image`],
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Non-Verbal Reasoning Test', item: CANONICAL },
  ],
}

const APP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Eduentry Non-Verbal Reasoning Test',
  description:
    'Free adaptive non-verbal reasoning test for children aged 6–18. Covers pattern completion, matrix puzzles, figure series, spatial rotation and shape codes. Delivers a standardised score (mean 100, SD 15) and UK percentile rank.',
  url: CANONICAL,
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', availability: 'https://schema.org/InStock' },
  featureList: 'Adaptive testing (IRT), Standardised score (mean 100 SD 15), UK percentile rank, Pattern completion, Matrix puzzles, Figure series, Spatial rotation, Shape codes',
  audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
  provider: { '@id': `${BASE}/#organization` },
}

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is non-verbal reasoning?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Non-verbal reasoning (NVR) is the ability to analyse, identify and interpret visual patterns and spatial relationships — without relying on language skills. It measures abstract thinking, pattern recognition, and logical reasoning using shapes, diagrams, and figures rather than words or numbers. NVR is considered a strong measure of raw intellectual potential because it is relatively independent of educational background, language skills, or vocabulary.',
      },
    },
    {
      '@type': 'Question',
      name: 'What question types appear in a non-verbal reasoning test?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The main non-verbal reasoning question types are: (1) Pattern completion — identify which piece completes a visual pattern; (2) Matrix puzzles — find the missing piece in a grid of shapes that follow a rule; (3) Figure series — identify what comes next in a sequence of shapes; (4) Spatial rotation — select which image shows a shape rotated or reflected correctly; (5) Shape codes — apply a code rule using shapes and symbols; (6) Odd one out — identify which shape does not belong in a group by its visual properties. Eduentry covers all of these.',
      },
    },
    {
      '@type': 'Question',
      name: 'How is non-verbal reasoning different from spatial reasoning?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Spatial reasoning is a subset of non-verbal reasoning that specifically focuses on mental rotation, 3D visualisation, and understanding how objects move through space. Non-verbal reasoning is broader — it includes all visual and abstract pattern-based reasoning. The 11+ and CAT4 treat them together under the "Non-Verbal Reasoning" label, which includes both pattern-based and spatial tasks.',
      },
    },
    {
      '@type': 'Question',
      name: 'At what age should children take a non-verbal reasoning test?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Non-verbal reasoning can be assessed from age 6. Eduentry supports ages 6–18, with question difficulty automatically calibrated to the child\'s ability. For 11+ preparation, most children start NVR practice in Year 4 or 5 (ages 8–10). NVR is also assessed in CAT4 at secondary school entry (ages 11–12) and in gifted identification programmes (such as CogAT in the USA and Singapore\'s GEP).',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a good non-verbal reasoning score?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Eduentry scores NVR on the standardised scale (mean 100, SD 15) used by GL Assessment and CAT4. An average score is 95–110. For 11+ grammar school entry, a score of 111–121+ is typically competitive. Scores of 120+ (top 10%) indicate strong abstract reasoning ability that is relevant for gifted programmes, selective school admissions, and academic tracking decisions.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can non-verbal reasoning be improved with practice?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes — research consistently shows that NVR improves with structured practice, particularly for question types like matrix puzzles and figure series. The most effective approaches are: (1) understanding the specific visual rules used in each question type; (2) practising with feedback — not just completing questions, but reviewing why each answer is correct; (3) using adaptive practice so question difficulty matches the child\'s current level; (4) learning systematic approaches (e.g. checking rows and columns for matrix puzzles) rather than relying on intuition.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why do some children score higher in NVR than verbal reasoning?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'NVR is less dependent on vocabulary and reading ability than verbal reasoning. Children who are strong visual thinkers, or who come from homes where English is not the primary language, often show a relatively higher NVR score compared to their verbal score. The reverse profile — higher verbal than NVR — is also common. A large discrepancy between verbal and NVR scores is worth noting, as it can indicate a learning strength profile that benefits from subject-specific support.',
      },
    },
  ],
}

const QUESTION_TYPES = [
  {
    type: 'Pattern Completion',
    desc: 'Identify which piece completes a large visual pattern — like a jigsaw, but following an abstract rule.',
    icon: '🧩',
    tags: ['11+', 'CAT4', 'CogAT'],
  },
  {
    type: 'Matrix Puzzles',
    desc: 'Find the missing cell in a grid where shapes change according to rules applied across rows and columns.',
    icon: '🔲',
    tags: ['11+', 'CAT4', 'CogAT', 'WISC-V'],
  },
  {
    type: 'Figure Series',
    desc: 'Identify what comes next in a sequence of shapes that changes by rotation, reflection, or feature addition.',
    icon: '🔄',
    tags: ['11+', 'CAT4'],
  },
  {
    type: 'Spatial Rotation',
    desc: 'Select which image correctly shows a 2D or 3D shape rotated, reflected, or viewed from a different angle.',
    icon: '↩️',
    tags: ['11+', 'CAT4', 'CogAT'],
  },
  {
    type: 'Shape Codes',
    desc: 'Apply a cipher that assigns codes to shapes by their properties (e.g. colour, size, number of sides).',
    icon: '🔑',
    tags: ['11+'],
  },
  {
    type: 'Odd One Out',
    desc: 'Identify which shape in a group does not share the same visual properties or pattern rule as the others.',
    icon: '🔍',
    tags: ['11+', 'CAT4'],
  },
]

export default function NonVerbalReasoningTestPage() {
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
          <span className="text-gray-700">Non-Verbal Reasoning Test</span>
        </nav>

        {/* Hero */}
        <section className="mb-20">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 rounded-full px-4 py-1.5 text-sm font-medium mb-6 border border-emerald-100">
            Free · Adaptive · Ages 6–18
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            Free Non-Verbal Reasoning Test Online{' '}
            <span className="text-emerald-600">for Children Ages 6–18</span>
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed mb-5 max-w-2xl">
            Eduentry&rsquo;s non-verbal reasoning test covers all six core NVR question types — pattern
            completion, matrix puzzles, figure series, spatial rotation, shape codes, and odd one out.
            Questions adapt to your child&rsquo;s ability in real time, producing a{' '}
            <strong className="text-gray-700">standardised score (mean 100, SD 15)</strong> on the same
            scale as GL Assessment and CAT4.
          </p>
          <div className="mb-6">
            <AuthorByline />
          </div>
          <div className="flex flex-wrap gap-3 mb-8">
            <CtaLink href="/academic-assessment" label="nvr_test_hero_cta" className="bg-emerald-600 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-emerald-700 transition-colors shadow-md shadow-emerald-100">
              Start free NVR test
            </CtaLink>
            <Link href="/sample-report" className="text-emerald-600 px-7 py-3.5 rounded-xl font-semibold hover:bg-emerald-50 transition-colors border border-emerald-200">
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

        {/* What is NVR */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">What Is Non-Verbal Reasoning?</h2>
          <p className="text-gray-500 mb-5 leading-relaxed">
            Non-verbal reasoning tests abstract thinking using visual patterns rather than words. It measures
            a child&rsquo;s ability to identify rules, relationships, and sequences in shapes and diagrams —
            skills that are largely independent of reading ability, language background, or vocabulary.
          </p>
          <p className="text-gray-500 mb-6 leading-relaxed">
            NVR is widely regarded as one of the purest measures of fluid intelligence — the capacity to solve
            new problems without relying on previously learned knowledge. This is why it features prominently
            in assessments used for selective school admissions and gifted identification:
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-5">
            {[
              { label: '11+ Grammar School Exam', detail: 'NVR is a core or heavily weighted subject in GL Assessment 11+ papers and CEM papers across England.', border: 'border-emerald-100 bg-emerald-50/40' },
              { label: "CAT4 Non-Verbal Battery", detail: 'The CAT4 Non-Verbal Reasoning Battery is one of four batteries used by UK schools to inform setting and academic planning.', border: 'border-blue-100 bg-blue-50/40' },
              { label: 'CogAT (US)', detail: 'The Non-Verbal Battery in CogAT is used to identify gifted students in US school districts and international schools worldwide.', border: 'border-indigo-100 bg-indigo-50/40' },
              { label: 'Singapore GEP / Malaysia MARA', detail: 'Gifted education screening in Singapore, Malaysia, and other Asian systems relies heavily on abstract reasoning tests equivalent to NVR.', border: 'border-purple-100 bg-purple-50/40' },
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
          <h2 className="text-2xl font-bold text-gray-900 mb-2">The Six Core NVR Question Types</h2>
          <p className="text-gray-500 mb-8">
            Eduentry covers all question types used in 11+ papers, CAT4, and CogAT non-verbal batteries.
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {QUESTION_TYPES.map(({ type, desc, icon, tags }) => (
              <div key={type} className="rounded-2xl border border-gray-100 p-5 hover:border-emerald-200 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{icon}</span>
                  <h3 className="font-bold text-gray-900">{type}</h3>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed mb-3">{desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {tags.map(tag => (
                    <span key={tag} className="text-xs font-medium text-gray-500 bg-gray-100 rounded px-2 py-0.5">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Scoring */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Reading Your Non-Verbal Reasoning Score</h2>
          <p className="text-gray-500 mb-6 leading-relaxed">
            Eduentry scores NVR using the standardised scale (mean 100, SD 15) — the same scale as GL Assessment
            SAS scores and the CAT4. Each score level maps to a percentile:
          </p>
          <div className="rounded-xl border border-gray-100 overflow-hidden mb-5">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-700">Score</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Percentile</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Interpretation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  { score: '125+', pct: 'Top 5%', label: 'Exceptional — gifted programme range', highlight: true },
                  { score: '115–124', pct: 'Top 16%', label: 'Above average — competitive for 11+ and CAT4', highlight: true },
                  { score: '95–114', pct: '37th–84th', label: 'Average to above average', highlight: false },
                  { score: '85–94', pct: '16th–37th', label: 'Below average — targeted practice beneficial', highlight: false },
                  { score: '<85', pct: 'Below 16th', label: 'Needs support — focus on foundations', highlight: false },
                ].map(({ score, pct, label, highlight }) => (
                  <tr key={score} className={highlight ? 'bg-emerald-50/60' : 'hover:bg-gray-50/50'}>
                    <td className={`p-4 font-mono font-bold ${highlight ? 'text-emerald-700' : 'text-gray-900'}`}>{score}</td>
                    <td className={`p-4 ${highlight ? 'text-emerald-600 font-medium' : 'text-gray-500'}`}>{pct}</td>
                    <td className={`p-4 ${highlight ? 'text-emerald-700' : 'text-gray-500'}`}>{label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500">
            Learn how IRT and standardised scores work:{' '}
            <Link href="/methodology" className="text-indigo-600 hover:underline font-medium">Methodology explained →</Link>
          </p>
        </section>

        {/* NVR vs VR */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Non-Verbal vs Verbal Reasoning: What&rsquo;s the Difference?</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-100">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left p-4 text-gray-400 font-medium bg-gray-50 border-b border-gray-100" />
                  <th className="text-left p-4 text-gray-700 font-semibold bg-gray-50 border-b border-gray-100">Verbal Reasoning</th>
                  <th className="text-left p-4 text-emerald-700 font-semibold bg-emerald-50 border-b border-emerald-100">Non-Verbal Reasoning</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  ['Medium', 'Words, language, letters', 'Shapes, diagrams, patterns'],
                  ['Core skill', 'Language pattern recognition', 'Visual-spatial pattern recognition'],
                  ['Language dependency', 'Moderate to high', 'Very low — language-independent'],
                  ['Example', 'Word codes, analogies, sequences', 'Matrix puzzles, spatial rotation'],
                  ['Assessed in', '11+, CAT4, ISEB', '11+, CAT4, CogAT, GEP'],
                  ['Linked to', 'Literacy, comprehension', 'Maths, science, engineering'],
                ].map(([feature, vr, nvr]) => (
                  <tr key={feature} className="hover:bg-gray-50/50">
                    <td className="p-4 font-medium text-gray-700">{feature}</td>
                    <td className="p-4 text-gray-500">{vr}</td>
                    <td className="p-4 text-emerald-700 bg-emerald-50/30">{nvr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Take both tests for a complete picture:{' '}
            <Link href="/verbal-reasoning-test" className="text-indigo-600 hover:underline">Free Verbal Reasoning Test →</Link>
          </p>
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
              { href: '/11-plus/non-verbal-reasoning', label: '11+ NVR Guide', desc: 'Detailed guide to non-verbal reasoning for 11+ preparation — all question types and scoring', accent: 'text-emerald-600', border: 'border-emerald-100' },
              { href: '/verbal-reasoning-test', label: 'Free Verbal Reasoning Test', desc: 'Take the companion verbal reasoning test — the other core reasoning subject in 11+ and CAT4', accent: 'text-indigo-600', border: 'border-indigo-100' },
              { href: '/11-plus-assessment', label: 'Full 11+ Assessment', desc: 'Complete 11+ diagnostic: NVR, VR, English and Maths in one session with a single overall SAS', accent: 'text-indigo-600', border: 'border-indigo-100' },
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
        <section className="bg-emerald-600 rounded-2xl p-10 sm:p-12">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold text-white mb-3">Test your child&rsquo;s non-verbal reasoning now</h2>
            <p className="text-emerald-100 mb-8 text-lg leading-relaxed">
              15 adaptive NVR questions. Instant SAS score (mean 100, SD 15) and UK percentile rank.
              Free for all ages 6–18 — no subscription, no account required to start.
            </p>
            <div className="flex flex-wrap gap-3">
              <CtaLink href="/academic-assessment" label="nvr_test_bottom_cta" className="bg-white text-emerald-600 px-7 py-3.5 rounded-xl font-semibold hover:bg-emerald-50 transition-colors">
                Start NVR test
              </CtaLink>
              <Link href="/" className="text-emerald-100 px-7 py-3.5 rounded-xl font-semibold hover:text-white hover:bg-emerald-700 transition-colors border border-emerald-500">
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
