import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'

const URL = 'https://eduentry.com/us/nwea-map-scores'

export const metadata: Metadata = {
  title: 'NWEA MAP Scores by Grade Level 2026: What\'s Average, Good, and Gifted',
  description:
    'NWEA MAP RIT scores by grade — what\'s average, above average, and gifted-level by grade and subject. Fall, Winter, Spring norms, 50th and 95th percentile benchmarks, and tools to look up any score.',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: 'NWEA MAP Scores by Grade Level 2026: What\'s Average, Good, and Gifted',
    description: 'MAP RIT benchmarks by grade — 50th percentile (average) and 95th percentile (gifted range) for Reading and Math, Fall 2026.',
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: 'US Gifted Program Testing', item: 'https://eduentry.com/us' },
    { '@type': 'ListItem', position: 3, name: 'NWEA MAP Scores', item: URL },
  ],
}

const FAQ = [
  {
    q: 'What is a good NWEA MAP score for gifted identification?',
    a: 'Most US gifted programmes that use MAP Growth as a criterion screen at the 90th–95th percentile or above. What counts as the 95th percentile varies by grade and subject — for Grade 3 Fall Math it is roughly RIT 212; for Grade 5 Fall Reading it is roughly RIT 221. Always check the norms table for the specific grade, subject, and test term (Fall, Winter, or Spring) since norms shift across all three.',
  },
  {
    q: 'What is a RIT score on NWEA MAP?',
    a: 'RIT stands for Rasch Unit — a continuous scale that spans the full K–12 curriculum. Because it is grade-independent, a RIT of 215 means the same level of academic achievement whether the student is in Grade 2 or Grade 7. This is what makes MAP useful for tracking individual growth over multiple years, rather than just comparing students within a grade.',
  },
  {
    q: 'Do MAP scores matter more than CogAT for gifted identification?',
    a: 'Most districts use both. CogAT measures reasoning ability (the ceiling on potential); MAP measures academic achievement (what has been mastered). A child can have a high CogAT score with a moderate MAP score if they have not yet been taught to the level their reasoning suggests they could reach — a common pattern in students who have had limited access to enrichment. See the full comparison at CogAT vs NWEA MAP for Gifted Identification.',
  },
  {
    q: 'What is the difference between Fall, Winter, and Spring MAP norms?',
    a: 'NWEA publishes separate national norms for Fall, Winter, and Spring because the national average grows across the year. A Grade 4 student who scores RIT 215 in Fall and RIT 219 in Spring has grown 4 points; whether that is above or below expected depends on which norm table you use. For gifted identification purposes, most districts use the Fall norms as the baseline.',
  },
  {
    q: 'What is the highest MAP RIT score possible?',
    a: 'The MAP Growth RIT scale does not have a fixed maximum — it is a continuous scale calibrated across the full K–12 curriculum. In practice, almost all K–8 students score between RIT 140 and RIT 285. Scores above RIT 250 for a primary student are exceptionally high and may indicate a need for subject acceleration rather than grade-level enrichment.',
  },
]

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

const MATH_NORMS = [
  { grade: 'K', fall50: 148, fall95: 165, fall99: 173 },
  { grade: '1', fall50: 162, fall95: 182, fall99: 191 },
  { grade: '2', fall50: 177, fall95: 196, fall99: 205 },
  { grade: '3', fall50: 188, fall95: 212, fall99: 221 },
  { grade: '4', fall50: 198, fall95: 220, fall99: 230 },
  { grade: '5', fall50: 206, fall95: 229, fall99: 238 },
  { grade: '6', fall50: 212, fall95: 236, fall99: 245 },
  { grade: '7', fall50: 218, fall95: 242, fall99: 251 },
  { grade: '8', fall50: 221, fall95: 247, fall99: 257 },
]

const READING_NORMS = [
  { grade: 'K', fall50: 149, fall95: 167, fall99: 176 },
  { grade: '1', fall50: 162, fall95: 183, fall99: 191 },
  { grade: '2', fall50: 174, fall95: 196, fall99: 204 },
  { grade: '3', fall50: 184, fall95: 207, fall99: 215 },
  { grade: '4', fall50: 193, fall95: 215, fall99: 223 },
  { grade: '5', fall50: 198, fall95: 221, fall99: 229 },
  { grade: '6', fall50: 203, fall95: 226, fall99: 234 },
  { grade: '7', fall50: 207, fall95: 230, fall99: 238 },
  { grade: '8', fall50: 210, fall95: 234, fall99: 242 },
]

export default function NweaMapScoresPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <PublicNav />

      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-14 space-y-10">
        <header>
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-gray-700">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/us" className="hover:text-gray-700">US Gifted Program Testing</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-700">NWEA MAP Scores</span>
          </nav>
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 rounded-full px-4 py-1.5 text-sm font-medium mb-5 border border-emerald-100">
            K–8 · RIT Scale · Math &amp; Reading Norms
          </div>
          <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">NWEA MAP Scores by Grade</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            NWEA MAP Growth uses a continuous <strong>RIT scale</strong> (Rasch Unit) that spans all grades.
            This guide shows Fall norms — the 50th percentile (national average) and 95th percentile (gifted
            identification range) — for Math and Reading from Kindergarten through Grade 8, with tools to
            look up any specific score.
          </p>
        </header>

        {/* Math norms */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">MAP Math RIT by grade — Fall norms</h2>
          <p className="text-gray-700 leading-relaxed text-sm">
            Fall norms are the most commonly used for gifted identification purposes. Scores are approximate,
            based on NWEA 2020 national norms.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-700">Grade</th>
                  <th className="text-left p-4 font-semibold text-gray-700">50th percentile (avg)</th>
                  <th className="text-left p-4 font-semibold text-gray-700 text-emerald-700">95th percentile</th>
                  <th className="text-left p-4 font-semibold text-gray-700 text-indigo-700">99th percentile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {MATH_NORMS.map(({ grade, fall50, fall95, fall99 }) => (
                  <tr key={grade} className="hover:bg-gray-50/50">
                    <td className="p-4 font-semibold text-gray-800">Grade {grade}</td>
                    <td className="p-4 text-gray-600 tabular-nums">{fall50}</td>
                    <td className="p-4 text-emerald-700 font-medium tabular-nums">{fall95}</td>
                    <td className="p-4 text-indigo-700 font-medium tabular-nums">{fall99}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400">Source: NWEA 2020 Norms Study — Fall Mathematics. Approximate values.</p>
        </section>

        {/* Reading norms */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">MAP Reading RIT by grade — Fall norms</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-700">Grade</th>
                  <th className="text-left p-4 font-semibold text-gray-700">50th percentile (avg)</th>
                  <th className="text-left p-4 font-semibold text-gray-700 text-emerald-700">95th percentile</th>
                  <th className="text-left p-4 font-semibold text-gray-700 text-indigo-700">99th percentile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {READING_NORMS.map(({ grade, fall50, fall95, fall99 }) => (
                  <tr key={grade} className="hover:bg-gray-50/50">
                    <td className="p-4 font-semibold text-gray-800">Grade {grade}</td>
                    <td className="p-4 text-gray-600 tabular-nums">{fall50}</td>
                    <td className="p-4 text-emerald-700 font-medium tabular-nums">{fall95}</td>
                    <td className="p-4 text-indigo-700 font-medium tabular-nums">{fall99}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400">Source: NWEA 2020 Norms Study — Fall Reading. Approximate values.</p>
        </section>

        {/* MAP calculators */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">MAP score calculators and tools</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { href: '/tools/nwea-rit-calculator', title: 'NWEA RIT Score Calculator', desc: 'Enter grade + Fall Math RIT to see the percentile band and whether it\'s above average.', cta: 'Use calculator →' },
              { href: '/tools/map-percentile-calculator', title: 'MAP Percentile Calculator', desc: 'Look up any MAP score across subjects, grades, and test terms (Fall/Winter/Spring).', cta: 'Use calculator →' },
              { href: '/tools/map-scores-by-grade-level-2026', title: 'MAP Scores by Grade Level 2026', desc: 'Full table of MAP RIT norms for all grades and subjects, with gifted thresholds.', cta: 'View table →' },
              { href: '/us/cogat-score-lookup', title: 'CogAT Score Lookup', desc: 'Look up a CogAT Composite SAS to see the national percentile and gifted eligibility.', cta: 'Look up CogAT →' },
            ].map(({ href, title, desc, cta }) => (
              <Link key={href} href={href} className="border border-gray-100 rounded-xl p-5 hover:border-emerald-200 transition-colors">
                <div className="font-semibold text-gray-900 mb-2">{title}</div>
                <div className="text-sm text-gray-500 mb-3 leading-relaxed">{desc}</div>
                <div className="text-xs font-semibold text-emerald-700">{cta}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* What scores mean for gifted ID */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">How MAP scores are used in gifted identification</h2>
          <p className="text-gray-700 leading-relaxed">
            MAP Growth is typically used as one of several criteria in gifted identification, not as a standalone
            qualifier. Here is how most districts use MAP scores in the process:
          </p>
          <div className="space-y-3">
            {[
              { scenario: 'Primary screen trigger', desc: 'Some districts use a MAP score above the 90th percentile as a flag that triggers further evaluation, including CogAT screening.' },
              { scenario: 'Secondary confirmation', desc: 'More commonly, MAP is used alongside CogAT — a child needs both a high reasoning score (CogAT 95th+) and a high achievement score (MAP 90th+) to qualify.' },
              { scenario: 'Subject-specific acceleration', desc: 'A MAP Math score above the 99th percentile, even with a moderate CogAT Composite, may qualify a child for subject-level acceleration in Math regardless of overall gifted programme placement.' },
              { scenario: 'Growth data', desc: 'Unusually rapid MAP Growth — moving more than 1–1.5 RIT points per year above the expected growth for the grade — can supplement a CogAT score that is just below threshold.' },
            ].map(({ scenario, desc }) => (
              <div key={scenario} className="border border-gray-100 rounded-xl p-4">
                <div className="font-semibold text-gray-900 text-sm mb-1">{scenario}</div>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-gray-900">Frequently asked questions</h2>
          {FAQ.map(({ q, a }) => (
            <details key={q} className="group border border-gray-100 rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between p-5 cursor-pointer list-none select-none hover:bg-gray-50 transition-colors">
                <span className="font-semibold text-gray-900 pr-4">{q}</span>
                <svg className="w-4 h-4 text-gray-400 flex-shrink-0 group-open:rotate-180 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 pb-5 pt-1 border-t border-gray-50">
                <p className="text-sm text-gray-500 leading-relaxed">{a}</p>
              </div>
            </details>
          ))}
        </section>

        {/* Sibling links */}
        <section className="border border-gray-100 rounded-2xl p-6 bg-gray-50/50">
          <h2 className="text-lg font-bold text-gray-900 mb-4">More US gifted testing guides</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/us/cogat-score-lookup', title: 'CogAT Score Lookup', desc: 'Enter a Composite SAS for instant percentile' },
              { href: '/us/gifted-program-testing', title: 'Gifted Program Testing Guide', desc: 'How districts identify gifted students' },
            ].map(({ href, title, desc }) => (
              <Link key={href} href={href} className="border border-gray-200 rounded-xl p-4 hover:border-emerald-200 hover:bg-white transition-colors">
                <div className="font-semibold text-gray-900 text-sm">{title}</div>
                <div className="text-xs text-gray-500 mt-1">{desc}</div>
              </Link>
            ))}
            <Link href="/us" className="border border-indigo-100 rounded-xl p-4 hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors">
              <div className="font-semibold text-indigo-700 text-sm">← US Gifted Testing hub</div>
              <div className="text-xs text-gray-500 mt-1">CogAT, MAP, gifted identification</div>
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-emerald-600 rounded-3xl p-10 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">See your child&rsquo;s reasoning score</h2>
          <p className="text-emerald-100 mb-6 text-sm leading-relaxed max-w-md mx-auto">
            Eduentry&rsquo;s free adaptive test measures verbal and non-verbal reasoning — the same abilities
            tested in CogAT — and gives an instant standardised score and percentile. Free, no subscription.
          </p>
          <Link href="/academic-assessment" className="inline-block bg-white text-emerald-600 px-8 py-4 rounded-xl font-semibold hover:bg-emerald-50 transition-colors">
            Start free assessment →
          </Link>
        </section>
      </main>
      <PublicFooter />
    </div>
  )
}
