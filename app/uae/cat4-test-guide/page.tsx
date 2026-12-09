import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import { AUTHOR_SCHEMA, AuthorBox } from '@/components/blog/Author'

const URL = 'https://eduentry.com/uae/cat4-test-guide'

export const metadata: Metadata = {
  title: 'CAT4 Test Guide UAE 2026: SAS Scores, Stanines & School Placement',
  description:
    'CAT4 UAE: what SAS scores and stanines mean for school placement and gifted programmes. Full SAS-to-stanine table, what Dubai and Abu Dhabi schools expect, and how to prepare your child.',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: 'CAT4 Test Guide UAE 2026: SAS Scores, Stanines & School Placement',
    description: 'CAT4 SAS scores and stanines explained for UAE parents — what gifted programmes require, how Dubai schools use results, and how to prepare.',
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: 'UAE School Admissions', item: 'https://eduentry.com/uae' },
    { '@type': 'ListItem', position: 3, name: 'CAT4 Test Guide', item: URL },
  ],
}

const FAQ = [
  {
    q: 'What is CAT4 and why do UAE schools use it?',
    a: 'CAT4 (Cognitive Abilities Test, 4th Edition) is a group-administered reasoning assessment published by GL Assessment. It measures Verbal, Quantitative, Non-Verbal, and Spatial reasoning — the four cognitive abilities most predictive of academic progress. UAE international schools use CAT4 because it is curriculum-independent: it measures reasoning ability rather than what has been taught, making it fair across children who have moved from different countries and school systems.',
  },
  {
    q: 'What is a good CAT4 score for a UAE school?',
    a: 'The national average SAS is 100. For gifted programme eligibility in most Dubai schools, schools typically look for a Composite SAS of 115–120 or above (Stanine 7–9, 84th–91st+ percentile). For top-set placement in standard classes, an SAS of 104–115 (Stanine 6–7) is generally sufficient. The exact threshold varies significantly by school, year group, and programme selectivity.',
  },
  {
    q: 'What is a stanine score in CAT4?',
    a: 'Stanine (Standard Nine) is a 9-point scale derived from the SAS. Stanine 5 is average; Stanines 7, 8, and 9 are above average to very high. Many UAE schools report CAT4 results as stanines rather than raw SAS scores because the 9-point scale is easier to communicate to parents. Stanine 9 corresponds to roughly SAS 127+ (top 4%).',
  },
  {
    q: 'What does a CAT4 profile mean for my child?',
    a: 'CAT4 produces four battery scores, not just one. A child can have a very high Quantitative score but an average Verbal score — this profile often indicates a natural strength in maths and science but doesn\'t predict weakness in language subjects once the right support is in place. Schools use the full profile to tailor instruction; parents can use it to understand where additional enrichment might be most beneficial.',
  },
  {
    q: 'How is CAT4 different from an IQ test?',
    a: 'CAT4 is a group-administered screening tool, not a full individual IQ assessment. It measures reasoning ability across four domains and is a strong predictor of academic performance, but it is not a clinical intelligence test. A very high CAT4 score may warrant a full psychoeducational evaluation (such as a WISC-V) for formal gifted identification, depending on the school\'s programme requirements.',
  },
  {
    q: 'Can you prepare for CAT4?',
    a: 'CAT4 is designed to measure underlying reasoning ability rather than curriculum knowledge, so "cramming" has limited impact. However, familiarity with the question formats — especially non-verbal reasoning matrices and spatial rotation tasks — does help reduce test anxiety and improve timing. Sustained activities that build genuine reasoning ability (Lego, chess, wide reading, mental arithmetic) are more effective than drilling practice papers alone.',
  },
]

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

export default function Cat4TestGuidePage() {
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
            <Link href="/uae" className="hover:text-gray-700">UAE School Admissions</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-700">CAT4 Test Guide</span>
          </nav>
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 rounded-full px-4 py-1.5 text-sm font-medium mb-5 border border-indigo-100">
            Dubai · Abu Dhabi · GL Assessment
          </div>
          <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">CAT4 Test Guide UAE 2026</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            CAT4 (Cognitive Abilities Test) is the most widely used assessment in UAE international schools.
            This guide explains what SAS scores and stanines mean, how Dubai and Abu Dhabi schools use results
            for class placement and gifted identification, and how to interpret your child&rsquo;s profile.
          </p>
        </header>

        {/* SAS / Stanine table */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">CAT4 SAS and stanine scores explained</h2>
          <p className="text-gray-700 leading-relaxed">
            CAT4 reports a <strong>Standardised Age Score (SAS)</strong> for each battery and an overall Composite,
            plus a <strong>stanine</strong> (1–9 scale). Both are age-adjusted — a 7-year-old and an 11-year-old
            with the same SAS have the same relative standing among their peers.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-700">SAS range</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Stanine</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Percentile (approx.)</th>
                  <th className="text-left p-4 font-semibold text-gray-700">UAE school meaning</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  ['127+', '9', '96th–99th', 'Gifted programme · select school eligibility', true],
                  ['119–126', '8', '89th–95th', 'Gifted/G&T identification · top set', true],
                  ['112–118', '7', '77th–88th', 'Above average · advanced set', false],
                  ['104–111', '6', '60th–76th', 'Above average · standard advanced', false],
                  ['96–103', '5', '40th–59th', 'Average · on-level placement', false],
                  ['89–95', '4', '23rd–39th', 'Below average · review support', false],
                  ['81–88', '3', '11th–22nd', 'Well below average · learning support', false],
                  ['73–80', '2', '4th–10th', 'Learning support recommended', false],
                  ['< 73', '1', 'Below 4th', 'Specialist review recommended', false],
                ].map(([sas, stanine, pct, meaning, highlight]) => (
                  <tr key={String(sas)} className={highlight ? 'bg-indigo-50/40 hover:bg-indigo-50' : 'hover:bg-gray-50/50'}>
                    <td className="p-4 font-semibold text-gray-800 tabular-nums">{sas}</td>
                    <td className="p-4 text-gray-700 font-medium">{stanine}</td>
                    <td className="p-4 text-gray-600 tabular-nums">{pct}</td>
                    <td className="p-4 text-gray-500">{meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Four batteries */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">The four CAT4 batteries</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { battery: 'Verbal Battery', color: 'border-blue-100 bg-blue-50/40', accent: 'text-blue-700', desc: 'Verbal classification, verbal analogies, odd one out. Predicts language arts, history and essay-based subjects.' },
              { battery: 'Quantitative Battery', color: 'border-purple-100 bg-purple-50/40', accent: 'text-purple-700', desc: 'Number analogies, number series, equation building. Predicts maths, physics and data-based subjects.' },
              { battery: 'Non-Verbal Battery', color: 'border-emerald-100 bg-emerald-50/40', accent: 'text-emerald-700', desc: 'Figure classification, figure analogies, matrices. Curriculum-independent reasoning — predicts general academic progress.' },
              { battery: 'Spatial Battery', color: 'border-orange-100 bg-orange-50/40', accent: 'text-orange-700', desc: 'Figure rotation, 2D/3D visualisation. Predicts design, engineering, architecture and sport.' },
            ].map(({ battery, color, accent, desc }) => (
              <div key={battery} className={`rounded-2xl border p-5 ${color}`}>
                <h3 className={`font-bold mb-2 ${accent}`}>{battery}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 leading-relaxed">
            A child with a significantly higher Non-Verbal score than Verbal score may be a strong visual-spatial
            learner who is under-performing in language-based subjects for reasons unrelated to general intelligence.
            Schools use the profile to plan targeted support and enrichment.
          </p>
        </section>

        {/* UAE gifted thresholds */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Gifted identification thresholds in UAE schools</h2>
          <p className="text-gray-700 leading-relaxed">
            There is no single UAE-wide gifted threshold. Schools set their own criteria, often combining CAT4
            with achievement test results and teacher recommendations. Common thresholds observed in Dubai
            and Abu Dhabi international schools:
          </p>
          <div className="space-y-3">
            {[
              { threshold: 'Composite SAS 120+', desc: 'Gifted and Talented (G&T) programme nomination at most GEMS, Taaleem and Innoventures schools' },
              { threshold: 'Composite SAS 115–119', desc: 'G&T consideration — typically reviewed alongside achievement data and teacher input' },
              { threshold: 'Single battery SAS 125+', desc: 'Domain-specific enrichment (e.g. Maths Olympiad track) even if Composite is below 120' },
              { threshold: 'Stanine 9 (SAS 127+)', desc: 'Referral for individual psychoeducational assessment at most UK-curriculum schools' },
            ].map(({ threshold, desc }) => (
              <div key={threshold} className="flex gap-4 border border-gray-100 rounded-xl p-4">
                <div className="flex-shrink-0 font-semibold text-sm text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-lg px-3 py-2 h-fit">{threshold}</div>
                <p className="text-sm text-gray-600 leading-relaxed pt-1">{desc}</p>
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
          <h2 className="text-lg font-bold text-gray-900 mb-4">More UAE guides</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/uae/dubai-gifted-schools', title: 'Dubai Gifted Schools 2026', desc: 'Which schools have gifted programmes and how to apply' },
              { href: '/uae/khda-school-admissions', title: 'KHDA School Admissions', desc: 'How to use KHDA inspection reports when choosing a school' },
            ].map(({ href, title, desc }) => (
              <Link key={href} href={href} className="border border-gray-200 rounded-xl p-4 hover:border-amber-200 hover:bg-white transition-colors">
                <div className="font-semibold text-gray-900 text-sm">{title}</div>
                <div className="text-xs text-gray-500 mt-1">{desc}</div>
              </Link>
            ))}
            <Link href="/uae" className="border border-amber-100 rounded-xl p-4 hover:border-amber-300 hover:bg-amber-50/40 transition-colors col-span-full sm:col-span-1">
              <div className="font-semibold text-amber-700 text-sm">← UAE admissions hub</div>
              <div className="text-xs text-gray-500 mt-1">CAT4, Dubai schools, KHDA</div>
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-10 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">See your child&rsquo;s CAT4-equivalent score</h2>
          <p className="text-orange-100 mb-6 text-sm leading-relaxed max-w-md mx-auto">
            Eduentry&rsquo;s free adaptive assessment measures verbal and non-verbal reasoning on the same mean-100,
            SD-15 scale as CAT4. Get an instant standardised score and percentile.
          </p>
          <Link href="/academic-assessment" className="inline-block bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold hover:bg-orange-50 transition-colors">
            Start free assessment →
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
