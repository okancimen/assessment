import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import CtaLink from '@/components/ui/CtaLink'
import { AuthorByline } from '@/components/blog/Author'

const BASE = 'https://eduentry.com'
const CANONICAL = `${BASE}/11-plus-assessment`

export const metadata: Metadata = {
  title: { absolute: 'Free Adaptive 11+ Assessment & Score Guide | Eduentry' },
  description:
    'Free 11+ assessment: instant SAS score, UK percentile rank and breakdown across VR, NVR, English and Maths. Adaptive questions, results in under an hour.',
  keywords:
    '11 plus assessment, 11+ assessment online, 11 plus test free, 11+ standardised score, 11+ percentile, free 11 plus practice, grammar school assessment',
  alternates: { canonical: CANONICAL, languages: { 'en-GB': CANONICAL, 'x-default': CANONICAL } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: 'Free Adaptive 11+ Assessment & Score Guide | Eduentry',
    description:
      'Instant SAS score (mean 100, SD 15), UK percentile rank, and four-subject breakdown. Verbal reasoning, NVR, English and Maths. Free — no subscription.',
    url: CANONICAL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Adaptive 11+ Assessment & Score Guide | Eduentry',
    description:
      'Free 11+ assessment: instant SAS score, percentile rank and subject breakdown. No subscription required.',
    images: [`${BASE}/opengraph-image`],
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: '11+ Preparation', item: `${BASE}/11-plus` },
    { '@type': 'ListItem', position: 3, name: '11+ Assessment', item: CANONICAL },
  ],
}

const APP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Eduentry 11+ Assessment',
  description:
    'Free adaptive 11+ assessment covering verbal reasoning, non-verbal reasoning, English and maths. Delivers a standardised score (mean 100, SD 15), UK percentile rank, and subject-level diagnostic breakdown.',
  url: CANONICAL,
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web',
  browserRequirements: 'Requires JavaScript. Compatible with all modern browsers.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'GBP',
    availability: 'https://schema.org/InStock',
  },
  featureList:
    'Adaptive testing (IRT), Standardised score (mean 100 SD 15), UK percentile rank, Verbal reasoning, Non-verbal reasoning, English, Mathematics, Subject diagnostic breakdown',
  inLanguage: 'en-GB',
  provider: { '@id': `${BASE}/#organization` },
}

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is an 11+ assessment?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'An 11+ assessment is a test that measures a child\'s ability across the subjects tested in the 11+ grammar school entrance examination: verbal reasoning, non-verbal reasoning, English, and mathematics. A good 11+ assessment gives you a standardised score — not just a raw percentage — so you can see exactly where your child stands relative to peers nationally and whether they are on track for selective school entry.',
      },
    },
    {
      '@type': 'Question',
      name: 'What does Eduentry\'s 11+ assessment include?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Eduentry\'s 11+ assessment covers all four subjects: Verbal Reasoning (analogies, word codes, sequences, classifications), Non-Verbal Reasoning (pattern completion, matrix puzzles, spatial rotation), English (comprehension, grammar, spelling, punctuation), and Mathematics (arithmetic, fractions, algebra, geometry). Each subject uses 15 adaptive questions powered by Item Response Theory (IRT). The assessment takes approximately 30–45 minutes and produces an instant standardised score (mean 100, SD 15) for each subject, plus a percentile ranking.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a good 11+ assessment score?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'On the Eduentry scale (mean 100, SD 15 — the same scale as GL Assessment and CAT4), most grammar schools look for scores in the range of 111–121 or above, depending on the school and region. A score of 115+ corresponds roughly to the top 16% nationally (84th percentile), which is competitive for most grammar schools. Scores of 125+ (top 5%) indicate a highly competitive candidate.',
      },
    },
    {
      '@type': 'Question',
      name: 'How is Eduentry different from other 11+ practice tests?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most free online 11+ tests give you a percentage right or wrong. Eduentry uses adaptive testing (Item Response Theory) to place your child on a standardised scale — the same scale used by GL Assessment, CAT4, and professional educational assessments. Each question adapts in real time to your child\'s ability level, so 15 questions provide the same precision as 60+ fixed questions. The result is a meaningful SAS score you can compare to grammar school entry requirements.',
      },
    },
    {
      '@type': 'Question',
      name: 'At what age should my child take an 11+ assessment?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The 11+ exam is sat in Year 6 (ages 10–11), but many families start taking practice assessments in Year 4 or 5 (ages 8–10) to establish a baseline and track progress. Eduentry supports children aged 6–17, so you can start building a picture of your child\'s verbal and non-verbal reasoning ability well before formal preparation begins.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is Eduentry\'s 11+ assessment free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, Eduentry is completely free. There are no subscriptions, no trial periods, and no payment required. You create a free parent account, add your child\'s profile with their date of birth, and start the assessment immediately. All four subjects, the full standardised score, and the percentile ranking are included at no cost.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Eduentry cover GL Assessment or CEM?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Eduentry\'s question content is aligned to the subject areas covered by both GL Assessment and CEM (Centre for Evaluation and Monitoring) 11+ papers, as well as ISEB pre-tests. All four core subject areas — verbal reasoning, non-verbal reasoning, English and maths — are assessed. The adaptive algorithm and standardised scoring methodology match the psychometric approach used by GL Assessment\'s standardised scores.',
      },
    },
  ],
}

const SUBJECTS = [
  {
    label: 'Verbal Reasoning',
    slug: 'verbal-reasoning',
    color: 'bg-indigo-50 border-indigo-100',
    accent: 'text-indigo-600',
    dot: 'bg-indigo-400',
    desc: 'Analogies, word codes, word sequences, odd one out, and logical classification. Tests the ability to think with language and identify patterns in words.',
    skills: ['Word analogies', 'Letter and number codes', 'Odd one out', 'Word sequences', 'Classification'],
    weight: 'All major 11+ papers',
  },
  {
    label: 'Non-Verbal Reasoning',
    slug: 'non-verbal-reasoning',
    color: 'bg-emerald-50 border-emerald-100',
    accent: 'text-emerald-600',
    dot: 'bg-emerald-400',
    desc: 'Pattern completion, matrix puzzles, figure series, and spatial rotation. Measures abstract thinking that is independent of language ability.',
    skills: ['Pattern completion', 'Matrix puzzles', 'Figure series', 'Spatial rotation', 'Shape codes'],
    weight: 'All major 11+ papers',
  },
  {
    label: 'English',
    slug: 'english',
    color: 'bg-rose-50 border-rose-100',
    accent: 'text-rose-600',
    dot: 'bg-rose-400',
    desc: 'Reading comprehension, grammar, spelling, punctuation, and vocabulary. Assessed in most GL Assessment 11+ papers and all independent school pre-tests.',
    skills: ['Reading comprehension', 'Grammar & punctuation', 'Spelling', 'Vocabulary', 'Written expression'],
    weight: 'GL Assessment & ISEB',
  },
  {
    label: 'Mathematics',
    slug: 'maths',
    color: 'bg-amber-50 border-amber-100',
    accent: 'text-amber-600',
    dot: 'bg-amber-400',
    desc: 'Arithmetic, fractions, percentages, algebra, geometry, and word problems at KS2 level. Tested in GL Assessment, CEM, and ISEB pre-tests.',
    skills: ['Mental arithmetic', 'Fractions & percentages', 'Algebra', 'Geometry', 'Word problems'],
    weight: 'GL Assessment, CEM & ISEB',
  },
]

const SCORE_GUIDE = [
  { score: '125+', pct: 'Top 5%', label: 'Exceptional — highly competitive', highlight: true },
  { score: '115–124', pct: 'Top 16%', label: 'Grammar school range, most areas', highlight: true },
  { score: '110–114', pct: 'Top 25%', label: 'Borderline — varies by school', highlight: false },
  { score: '100–109', pct: '37th–63rd', label: 'Average — continued prep recommended', highlight: false },
  { score: '<100', pct: 'Below 37th', label: 'Focus on core skills first', highlight: false },
]

export default function ElevenPlusAssessmentPage() {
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
          <Link href="/11-plus" className="hover:text-gray-700">11+ Preparation</Link>
          <span className="mx-2">›</span>
          <span className="text-gray-700">11+ Assessment</span>
        </nav>

        {/* Hero */}
        <section className="mb-20">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 rounded-full px-4 py-1.5 text-sm font-medium mb-6 border border-indigo-100">
            Free · Adaptive · Ages 6–17
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            Free Adaptive 11+ Assessment —{' '}
            <span className="text-indigo-600">Standardised Score &amp; Percentile</span>
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed mb-5 max-w-2xl">
            Most free 11+ tests give you a percentage right or wrong. Eduentry gives you a{' '}
            <strong className="text-gray-700">standardised score on the GL Assessment scale</strong> (mean 100, SD 15),
            a UK percentile rank, and a subject-level diagnostic — so you know exactly where your child stands
            before the real exam.
          </p>
          <div className="mb-6">
            <AuthorByline />
          </div>
          <div className="flex flex-wrap gap-3 mb-8">
            <CtaLink href="/academic-assessment" label="11plus_assessment_hero_cta" className="bg-indigo-600 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-100">
              Start free 11+ assessment
            </CtaLink>
            <Link href="/sample-report" className="text-indigo-600 px-7 py-3.5 rounded-xl font-semibold hover:bg-indigo-50 transition-colors border border-indigo-200">
              View sample report
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-gray-400">
            <span>4 subjects</span>
            <span className="hidden sm:inline">·</span>
            <span>15 adaptive questions per subject</span>
            <span className="hidden sm:inline">·</span>
            <span>About 30–45 minutes</span>
            <span className="hidden sm:inline">·</span>
            <span>Instant SAS score</span>
          </div>
        </section>

        {/* Why a Standardised Score Matters */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Why a Standardised Score Matters for 11+ Preparation</h2>
          <p className="text-gray-500 mb-6 leading-relaxed">
            The 11+ is a selective exam — your child is competing against thousands of other children, not against
            a fixed pass mark. A raw percentage tells you how many questions they answered correctly on a particular
            test. A standardised score (SAS) tells you where they sit in the ability distribution of same-age peers
            nationally — which is what grammar school admissions actually measure.
          </p>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                label: 'SAS Score',
                detail: 'Mean 100, SD 15 — the same scale used by GL Assessment, CAT4, NFER and WISC-V. A score of 115 always means the same thing regardless of which test you use.',
                accent: 'bg-indigo-50 border-indigo-100 text-indigo-700',
              },
              {
                label: 'Percentile Rank',
                detail: 'Exactly what percentage of same-age children score lower than your child. The 84th percentile means your child outperforms 84% of peers — the information grammar schools use.',
                accent: 'bg-emerald-50 border-emerald-100 text-emerald-700',
              },
              {
                label: 'Subject Diagnostic',
                detail: 'Individual SAS scores for each of the four 11+ subjects, showing which areas need the most work before the real exam.',
                accent: 'bg-amber-50 border-amber-100 text-amber-700',
              },
            ].map(({ label, detail, accent }) => (
              <div key={label} className={`rounded-2xl border p-5 ${accent.split(' ').slice(0, 2).join(' ')}`}>
                <div className={`text-xs font-bold uppercase tracking-wider mb-2 ${accent.split(' ')[2]}`}>{label}</div>
                <p className="text-sm text-gray-600 leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Four subjects */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">What the 11+ Assessment Covers</h2>
          <p className="text-gray-500 mb-8">
            Eduentry covers all four subjects assessed in GL Assessment, CEM, and ISEB pre-tests — the three main
            frameworks used by English grammar schools and independent school pre-tests.
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {SUBJECTS.map(({ label, slug, color, accent, dot, weight, desc, skills }) => (
              <div key={slug} className={`rounded-2xl border p-6 ${color}`}>
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-gray-900 text-lg">{label}</h3>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full bg-white/70 border border-white/80 ${accent}`}>{weight}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{desc}</p>
                <ul className="space-y-1">
                  {skills.map(s => (
                    <li key={s} className="text-xs text-gray-500 flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dot}`} />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-5">
            Want a deep dive into each subject? See the{' '}
            <Link href="/11-plus/verbal-reasoning" className="text-indigo-600 hover:underline">Verbal Reasoning guide</Link>,{' '}
            <Link href="/11-plus/non-verbal-reasoning" className="text-indigo-600 hover:underline">Non-Verbal Reasoning guide</Link>, and the{' '}
            <Link href="/11-plus" className="text-indigo-600 hover:underline">11+ preparation hub</Link>.
          </p>
        </section>

        {/* How Adaptive Testing Works */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">How Adaptive Testing Gives a More Accurate Score</h2>
          <p className="text-gray-500 mb-6 leading-relaxed">
            Eduentry uses <strong className="text-gray-700">Item Response Theory (IRT)</strong> — the same psychometric
            framework used by PISA, CAT4, and the Digital SAT. Instead of asking every child the same fixed set of
            questions, the assessment adjusts in real time:
          </p>
          <div className="space-y-4 mb-6">
            {[
              { n: '1', t: 'Correct answer', d: 'The next question is harder, targeting a higher ability level to narrow the range of your child\'s true score.' },
              { n: '2', t: 'Incorrect answer', d: 'The next question is easier, repositioning the estimate. No child faces questions that are wildly too hard or too easy.' },
              { n: '3', t: 'After 15 questions', d: 'The system has enough data to produce a standardised score with a Standard Error of Measurement (SEM) of approximately ±5–7 points — comparable to a 60-question fixed test.' },
            ].map(({ n, t, d }) => (
              <div key={n} className="flex gap-4">
                <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-indigo-600">{n}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-900 text-sm">{t} → </span>
                  <span className="text-sm text-gray-500">{d}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500">
            Learn more about the methodology:{' '}
            <Link href="/methodology" className="text-indigo-600 hover:underline font-medium">How Eduentry scoring works →</Link>
          </p>
        </section>

        {/* Score guide */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Reading Your 11+ Assessment Score</h2>
          <p className="text-gray-500 mb-6 leading-relaxed">
            Grammar schools set their own pass marks each year, but most fall in the top 10–25% nationally.
            Here is how Eduentry SAS scores map to grammar school competitiveness. For the full percentile table,
            see the{' '}
            <Link href="/11-plus/sas-scores" className="text-indigo-600 hover:underline font-medium">SAS scores guide</Link>.
          </p>
          <div className="rounded-xl border border-gray-100 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-700">SAS Score</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Percentile</th>
                  <th className="text-left p-4 font-semibold text-gray-700">11+ Indication</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {SCORE_GUIDE.map(({ score, pct, label, highlight }) => (
                  <tr key={score} className={highlight ? 'bg-emerald-50/60' : 'hover:bg-gray-50/50'}>
                    <td className={`p-4 font-mono font-bold ${highlight ? 'text-emerald-700' : 'text-gray-900'}`}>{score}</td>
                    <td className={`p-4 ${highlight ? 'text-emerald-600 font-medium' : 'text-gray-500'}`}>{pct}</td>
                    <td className={`p-4 ${highlight ? 'text-emerald-700' : 'text-gray-500'}`}>{label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            Pass marks vary by school, year, and region. Always check your target school&rsquo;s requirements.
            Use the free{' '}
            <Link href="/tools/11-plus-sas-checker" className="hover:underline">11+ SAS checker tool</Link> to look up any score.
          </p>
        </section>

        {/* Comparison */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">11+ Assessment Comparison</h2>
          <p className="text-gray-500 mb-7">What you get from Eduentry vs. a typical free practice test.</p>
          <div className="overflow-x-auto rounded-2xl border border-gray-100">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left p-4 text-gray-400 font-medium bg-gray-50 border-b border-gray-100 w-[40%]" />
                  <th className="text-left p-4 text-gray-500 font-medium bg-gray-50 border-b border-gray-100">Typical free test</th>
                  <th className="text-left p-4 text-indigo-700 font-semibold bg-indigo-50 border-b border-indigo-100">Eduentry</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  ['Score format', '% correct', 'SAS (mean 100, SD 15)'],
                  ['Difficulty', 'Fixed for all children', 'Adapts in real time (IRT)'],
                  ['National context', 'None', 'UK percentile rank'],
                  ['Subjects covered', '1 or 2 subjects', 'VR, NVR, English, Maths'],
                  ['Time required', '45–90 min', '~30–45 min total'],
                  ['Cost', 'Free to £15/month', 'Always free'],
                ].map(([feature, generic, ours]) => (
                  <tr key={feature} className="hover:bg-gray-50/50">
                    <td className="p-4 font-medium text-gray-700">{feature}</td>
                    <td className="p-4 text-gray-400">{generic}</td>
                    <td className="p-4 text-indigo-700 font-semibold bg-indigo-50/40">{ours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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

        {/* Related links */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related 11+ Resources</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { href: '/11-plus', label: '11+ Preparation Hub', desc: 'Complete guide to grammar school preparation: timeline, subjects, regions, and score benchmarks', accent: 'text-indigo-600', border: 'border-indigo-100' },
              { href: '/verbal-reasoning-test', label: 'Free Verbal Reasoning Test', desc: 'Dedicated verbal reasoning practice test for children aged 6–18 with instant SAS score', accent: 'text-indigo-600', border: 'border-indigo-100' },
              { href: '/non-verbal-reasoning-test', label: 'Free Non-Verbal Reasoning Test', desc: 'Dedicated NVR practice test — patterns, matrices and spatial reasoning, all ages', accent: 'text-indigo-600', border: 'border-indigo-100' },
              { href: '/methodology', label: 'How Scoring Works', desc: 'Technical explanation of IRT, MAP estimation and the standardised score scale', accent: 'text-indigo-600', border: 'border-indigo-100' },
            ].map(({ href, label, desc, accent, border }) => (
              <Link key={href} href={href} className={`border ${border} rounded-2xl p-5 hover:shadow-sm transition-all`}>
                <div className={`text-xs font-semibold mb-1 ${accent}`}>11+ Resource</div>
                <div className="font-bold text-gray-900 mb-1">{label}</div>
                <div className="text-sm text-gray-500">{desc}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-indigo-600 rounded-2xl p-10 sm:p-12">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold text-white mb-3">Start your child&rsquo;s free 11+ assessment</h2>
            <p className="text-indigo-200 mb-8 text-lg leading-relaxed">
              Verbal reasoning, non-verbal reasoning, English and maths. SAS score, UK percentile rank and
              subject breakdown — in under an hour. Free, always.
            </p>
            <div className="flex flex-wrap gap-3">
              <CtaLink href="/academic-assessment" label="11plus_assessment_bottom_cta" className="bg-white text-indigo-600 px-7 py-3.5 rounded-xl font-semibold hover:bg-indigo-50 transition-colors">
                Start free assessment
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
