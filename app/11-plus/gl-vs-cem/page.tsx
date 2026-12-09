import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import { AUTHOR_SCHEMA, AuthorBox } from '@/components/blog/Author'

const URL = 'https://eduentry.com/11-plus/gl-vs-cem'

export const metadata: Metadata = {
  title: 'GL Assessment vs CEM 11+: Key Differences, Areas and How to Prepare',
  description:
    'GL Assessment uses separate papers (VR, NVR, English, Maths) with a 1-hour format. CEM mixes all subjects in a single multi-part paper with strict timing. Find out which provider tests your area and what that means for preparation.',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: 'GL Assessment vs CEM 11+: Key Differences, Areas and How to Prepare',
    description: 'GL vs CEM: separate papers vs mixed format, 1-hour vs 45-minute timing, which areas use which — and what it means for your preparation.',
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: '11+ Preparation', item: 'https://eduentry.com/11-plus' },
    { '@type': 'ListItem', position: 3, name: 'GL vs CEM', item: URL },
  ],
}

const FAQ = [
  {
    q: 'What is the main difference between GL Assessment and CEM 11+?',
    a: 'GL Assessment uses separate, predictable papers for each subject (Verbal Reasoning, Non-Verbal Reasoning, English, Mathematics), each typically lasting around 50 minutes. CEM (Centre for Evaluation and Monitoring, now part of Cambridge) uses a mixed-format paper that combines all subjects without warning, with very tight per-question timing. GL is considered more coachable because the structure is consistent year to year; CEM deliberately changes its format to reduce the advantage of tutoring.',
  },
  {
    q: 'Which areas use GL Assessment?',
    a: 'GL Assessment is used in Kent, Buckinghamshire, Gloucestershire, Berkshire (some schools), Hertfordshire (some schools), Birmingham, Walsall, and Wolverhampton, plus many independent school pre-tests (ISEB). Some areas use a mix of GL and their own papers.',
  },
  {
    q: 'Which areas use CEM?',
    a: 'CEM is used in areas including Trafford, Wirral, Essex (some schools), Lincolnshire (some schools), Warwickshire, and several grammar schools in the South East. The list changes periodically as schools switch providers, so always verify with the specific school or consortium.',
  },
  {
    q: 'Is GL or CEM harder?',
    a: 'Neither is objectively harder — the standardised scoring process adjusts for each cohort, so a "harder" paper does not disadvantage your child if everyone finds it harder. CEM is considered less coachable because its unpredictable format rewards genuine reasoning ability rather than practised test-technique, which some families find more difficult to prepare for.',
  },
  {
    q: 'Can I prepare for both GL and CEM?',
    a: 'Yes. Building strong underlying skills — verbal reasoning, pattern recognition, reading speed, mental arithmetic — benefits performance on both. For GL, additionally practise the structured paper formats and timed repetition. For CEM, focus on switching quickly between subjects and working accurately under strict time pressure.',
  },
]

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

const GL_AREAS = ['Kent', 'Buckinghamshire', 'Birmingham', 'Walsall', 'Wolverhampton', 'Gloucestershire', 'Some Berkshire schools', 'Some Hertfordshire schools', 'Most ISEB pre-tests']
const CEM_AREAS = ['Trafford', 'Wirral', 'Warwickshire', 'Some Essex schools', 'Some Lincolnshire schools', 'Some South East consortia']

export default function GlVsCemPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(AUTHOR_SCHEMA) }} />
      <PublicNav />

      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-14 space-y-10">
        <header>
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-gray-700">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/11-plus" className="hover:text-gray-700">11+ Preparation</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-700">GL vs CEM</span>
          </nav>
          <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">GL Assessment vs CEM 11+</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            The two main 11+ providers — <strong>GL Assessment</strong> and <strong>CEM</strong> — use very
            different test formats. Understanding which one your grammar school uses, and how the formats differ,
            is the first step to effective preparation.
          </p>
        </header>

        {/* Quick comparison */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Side-by-side comparison</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-100">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left p-4 text-gray-400 font-medium bg-gray-50 border-b border-gray-100 w-[35%]" />
                  <th className="text-left p-4 text-indigo-700 font-semibold bg-indigo-50 border-b border-indigo-100">GL Assessment</th>
                  <th className="text-left p-4 text-emerald-700 font-semibold bg-emerald-50 border-b border-emerald-100">CEM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  ['Paper format', 'Separate papers per subject', 'Mixed multi-part paper'],
                  ['Subjects tested', 'VR, NVR, English, Maths', 'All subjects blended together'],
                  ['Typical duration', '45–55 min per paper', '45–50 min total'],
                  ['Timing per question', 'Moderate — 25–40 sec', 'Strict — often 10–18 sec'],
                  ['Year-to-year consistency', 'High — similar structure each year', 'Varies — format changes to reduce coaching'],
                  ['Scoring', 'Separate SAS per paper', 'Composite SAS across all sections'],
                  ['How coachable?', 'More coachable — structured format', 'Less coachable — rewards real reasoning'],
                ].map(([feature, gl, cem]) => (
                  <tr key={feature} className="hover:bg-gray-50/50">
                    <td className="p-4 font-medium text-gray-700">{feature}</td>
                    <td className="p-4 text-indigo-700 bg-indigo-50/30">{gl}</td>
                    <td className="p-4 text-emerald-700 bg-emerald-50/30">{cem}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* GL areas */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Areas using GL Assessment</h2>
          <p className="text-gray-700 leading-relaxed">
            GL Assessment papers are separated by subject — your child will typically sit individual papers for
            Verbal Reasoning, Non-Verbal Reasoning, English, and Mathematics. Each is marked and standardised
            separately, then combined into a qualifying score.
          </p>
          <div className="flex flex-wrap gap-2">
            {GL_AREAS.map(a => (
              <span key={a} className="bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-lg px-3 py-1.5 text-sm">{a}</span>
            ))}
          </div>
        </section>

        {/* CEM areas */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Areas using CEM</h2>
          <p className="text-gray-700 leading-relaxed">
            CEM papers deliberately vary each year. Sections covering verbal, numerical, and spatial reasoning
            appear in the same paper, often with very short time limits per question. The goal is to measure
            genuine reasoning rather than practised test technique.
          </p>
          <div className="flex flex-wrap gap-2">
            {CEM_AREAS.map(a => (
              <span key={a} className="bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg px-3 py-1.5 text-sm">{a}</span>
            ))}
          </div>
          <p className="text-sm text-gray-500 bg-amber-50 border border-amber-100 rounded-xl p-4">
            <strong>Always verify with the school:</strong> providers change, and some areas use consortium papers
            that mix elements of both. The definitive source is the specific grammar school&rsquo;s admissions
            information for the year of entry.
          </p>
        </section>

        {/* Preparation differences */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">How preparation differs</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-6">
              <h3 className="font-bold text-indigo-800 mb-3">Preparing for GL Assessment</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-indigo-400 mt-0.5">•</span>Use official GL Assessment practice papers</li>
                <li className="flex gap-2"><span className="text-indigo-400 mt-0.5">•</span>Practice each subject separately under timed conditions</li>
                <li className="flex gap-2"><span className="text-indigo-400 mt-0.5">•</span>Learn all standard VR and NVR question types</li>
                <li className="flex gap-2"><span className="text-indigo-400 mt-0.5">•</span>Aim for speed and accuracy in English and Maths</li>
                <li className="flex gap-2"><span className="text-indigo-400 mt-0.5">•</span>Review each paper to identify weak question types</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-6">
              <h3 className="font-bold text-emerald-800 mb-3">Preparing for CEM</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">•</span>Focus on building raw reasoning ability, not test-technique</li>
                <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">•</span>Practise switching quickly between different question types</li>
                <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">•</span>Speed is critical — 10–18 seconds per question is common</li>
                <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">•</span>Wide reading and mental arithmetic are more important than drilling</li>
                <li className="flex gap-2"><span className="text-emerald-400 mt-0.5">•</span>Use published CEM-style practice packs with mixed formats</li>
              </ul>
            </div>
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

        {/* Sibling page links */}
        <section className="border border-gray-100 rounded-2xl p-6 bg-gray-50/50">
          <h2 className="text-lg font-bold text-gray-900 mb-4">More 11+ preparation guides</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/11-plus/sas-scores', title: 'SAS Scores Explained', desc: 'What 111, 115, 121 and 130 actually mean' },
              { href: '/11-plus/verbal-reasoning', title: 'Verbal Reasoning Guide', desc: 'Question types, preparation and scoring' },
              { href: '/11-plus/non-verbal-reasoning', title: 'Non-Verbal Reasoning Guide', desc: 'Patterns, matrices and spatial reasoning' },
            ].map(({ href, title, desc }) => (
              <Link key={href} href={href} className="border border-gray-200 rounded-xl p-4 hover:border-indigo-200 hover:bg-white transition-colors">
                <div className="font-semibold text-gray-900 text-sm">{title}</div>
                <div className="text-xs text-gray-500 mt-1">{desc}</div>
              </Link>
            ))}
            <Link href="/11-plus" className="border border-indigo-100 rounded-xl p-4 hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors">
              <div className="font-semibold text-indigo-700 text-sm">← Back to 11+ hub</div>
              <div className="text-xs text-gray-500 mt-1">Free practice tests with instant SAS scores</div>
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-indigo-600 rounded-3xl p-10 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Test your child&rsquo;s reasoning ability now</h2>
          <p className="text-indigo-100 mb-6 text-sm leading-relaxed max-w-md mx-auto">
            Eduentry&rsquo;s adaptive assessment covers Verbal Reasoning, Non-Verbal Reasoning, English and Maths —
            the four subjects tested in both GL and CEM 11+ papers. Get a standardised score and percentile in under 45 minutes.
          </p>
          <Link href="/academic-assessment" className="inline-block bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-indigo-50 transition-colors">
            Start free 11+ practice test →
          </Link>
        </section>
        <div className="mt-10">
          <AuthorBox locale="en" />
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
