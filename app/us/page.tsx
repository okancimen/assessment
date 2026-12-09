import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'

const URL = 'https://eduentry.com/us'

export const metadata: Metadata = {
  title: 'US Gifted Program Testing Hub 2026 | CogAT, NWEA MAP & Gifted Identification',
  description:
    'Complete guide to US gifted program identification: CogAT score lookup, NWEA MAP scores by grade, gifted testing thresholds, how districts identify gifted students, and how to prepare.',
  keywords: 'US gifted program testing, CogAT score lookup, NWEA MAP scores gifted, gifted identification US, gifted program requirements, CogAT SAS percentile',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: 'US Gifted Program Testing Hub 2026 | CogAT, NWEA MAP & Gifted Identification',
    description: 'CogAT scores, NWEA MAP gifted thresholds, and how US school districts identify gifted students — complete guide for American parents.',
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: 'US Gifted Program Testing', item: URL },
  ],
}

const CHILD_PAGES = [
  {
    href: '/us/cogat-score-lookup',
    title: 'CogAT Score Lookup',
    desc: 'Enter your child\'s Composite SAS to see the exact national percentile and whether it meets gifted programme thresholds.',
    icon: '🔍',
    color: 'bg-indigo-50 border-indigo-100 hover:border-indigo-300',
    accent: 'text-indigo-700',
    cta: 'Look up score →',
  },
  {
    href: '/us/nwea-map-scores',
    title: 'NWEA MAP Scores Guide',
    desc: 'MAP RIT scores by grade, what\'s average vs. gifted, and how to interpret Fall, Winter, and Spring results.',
    icon: '📈',
    color: 'bg-emerald-50 border-emerald-100 hover:border-emerald-300',
    accent: 'text-emerald-700',
    cta: 'See score guide →',
  },
  {
    href: '/us/gifted-program-testing',
    title: 'Gifted Program Testing Guide',
    desc: 'How US districts identify gifted students, which tests they use, what scores are needed, and how to prepare.',
    icon: '🎓',
    color: 'bg-purple-50 border-purple-100 hover:border-purple-300',
    accent: 'text-purple-700',
    cta: 'Read guide →',
  },
]

const KEY_TESTS = [
  { test: 'CogAT', full: 'Cognitive Abilities Test', scale: 'SAS: mean 100, SD 16', use: 'Primary gifted screening in K–8' },
  { test: 'NWEA MAP', full: 'Measures of Academic Progress (Growth)', scale: 'RIT scale (K–12 continuous)', use: 'Achievement and growth tracking; gifted supplementary data' },
  { test: 'NNAT', full: 'Naglieri Nonverbal Ability Test', scale: 'NNAS: mean 100, SD 15', use: 'Non-verbal gifted screening, often used alongside CogAT' },
  { test: 'WISC-V', full: 'Wechsler Intelligence Scale for Children', scale: 'FSIQ: mean 100, SD 15', use: 'Individual IQ assessment; required by some programmes for formal gifted ID' },
  { test: 'ISEE / SSAT', full: 'Independent School entrance exams', scale: 'Scaled score + percentile', use: 'Private school admissions, not gifted identification' },
]

export default function UsHubPage() {
  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <PublicNav />

      <main className="max-w-4xl mx-auto px-6 py-16">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-10">
          <Link href="/" className="hover:text-gray-600">Home</Link>
          <span className="mx-2">›</span>
          <span className="text-gray-700">US Gifted Program Testing</span>
        </nav>

        {/* Hero */}
        <section className="mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 rounded-full px-4 py-1.5 text-sm font-medium mb-7 border border-indigo-100">
            CogAT · NWEA MAP · Gifted Identification · K–8
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            US Gifted Program Testing
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-2xl">
            Most US school districts that offer gifted programs screen students using the <strong>CogAT</strong> (Cognitive
            Abilities Test) and/or <strong>NWEA MAP Growth</strong> scores. Understanding what your child&rsquo;s scores
            mean — and what thresholds programs require — is essential to navigating gifted identification.
            This hub covers the main tests, score interpretation, and preparation.
          </p>
        </section>

        {/* Child page cards */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">US gifted testing guides</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {CHILD_PAGES.map(({ href, title, desc, icon, color, accent, cta }) => (
              <Link key={href} href={href} className={`rounded-2xl border p-6 transition-colors ${color}`}>
                <div className="text-3xl mb-4">{icon}</div>
                <h3 className={`font-bold text-lg mb-2 ${accent}`}>{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{desc}</p>
                <div className={`text-xs font-semibold ${accent}`}>{cta}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* How gifted ID works */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How US gifted identification works</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            There is no single national standard for gifted identification in the US — each state and often each
            district sets its own criteria. However, most programs share a common structure:
          </p>
          <div className="space-y-4">
            {[
              { step: '1', title: 'Universal screening', desc: 'Many districts screen all K–2 students (sometimes K–3) using a cognitive ability test (usually CogAT) to identify candidates for further evaluation.' },
              { step: '2', title: 'Multi-criteria evaluation', desc: 'Students who score above a threshold (often 95th–98th percentile) are evaluated using additional data: MAP Growth scores, teacher recommendations, achievement test results, and sometimes portfolio evidence.' },
              { step: '3', title: 'Committee decision', desc: 'A gifted review committee — typically including teachers, an administrator, and sometimes a psychologist — makes the final placement decision based on all available data.' },
              { step: '4', title: 'Programme placement', desc: 'Depending on the district, gifted placement may mean pull-out enrichment sessions, full-day gifted classrooms, or subject-specific acceleration.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex gap-4">
                <div className="flex-shrink-0 w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 font-bold text-sm flex items-center justify-center">{step}</div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">{title}</div>
                  <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tests table */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Main tests used in US gifted identification</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-100">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-700">Test</th>
                  <th className="text-left p-4 font-semibold text-gray-700 hidden sm:table-cell">Full name</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Scale</th>
                  <th className="text-left p-4 font-semibold text-gray-700 hidden md:table-cell">Typical use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {KEY_TESTS.map(({ test, full, scale, use }) => (
                  <tr key={test} className="hover:bg-gray-50/50">
                    <td className="p-4 font-semibold text-gray-900">{test}</td>
                    <td className="p-4 text-gray-600 hidden sm:table-cell">{full}</td>
                    <td className="p-4 text-gray-600 tabular-nums">{scale}</td>
                    <td className="p-4 text-gray-500 hidden md:table-cell">{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* CogAT vs MAP */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">CogAT vs NWEA MAP: what&rsquo;s the difference?</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-6">
              <h3 className="font-bold text-indigo-800 mb-3">CogAT</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>Measures <strong>reasoning ability</strong> (Verbal, Quantitative, Non-Verbal)</li>
                <li>Group-administered cognitive test</li>
                <li>Score: Composite SAS, mean 100 SD 16</li>
                <li>95th percentile ≈ SAS 125</li>
                <li>Primary screening tool for gifted identification</li>
                <li>Does not measure curriculum achievement</li>
              </ul>
              <Link href="/us/cogat-score-lookup" className="inline-block mt-4 text-xs font-semibold text-indigo-700 hover:underline">
                Look up a CogAT score →
              </Link>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-6">
              <h3 className="font-bold text-emerald-800 mb-3">NWEA MAP Growth</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>Measures <strong>academic achievement</strong> (Reading, Maths, Science)</li>
                <li>Adaptive achievement test, taken 2–3× per year</li>
                <li>Score: RIT scale (grade-independent)</li>
                <li>95th percentile varies by grade and subject</li>
                <li>Used as secondary data alongside CogAT</li>
                <li>Tracks growth over time, not just ranking</li>
              </ul>
              <Link href="/us/nwea-map-scores" className="inline-block mt-4 text-xs font-semibold text-emerald-700 hover:underline">
                MAP scores by grade →
              </Link>
            </div>
          </div>
        </section>

        {/* Gifted thresholds */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Typical gifted thresholds in US districts</h2>
          <div className="rounded-xl border border-gray-100 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-700">Score</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Percentile</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Gifted programme implication</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  ['CogAT SAS 132+', '98th+', 'Highly selective programs; may require WISC-V for formal ID', true],
                  ['CogAT SAS 125–131', '95th–97th', 'Standard gifted programme eligibility in most districts', true],
                  ['CogAT SAS 116–124', '86th–94th', 'Review required — many districts use 95th as the cut-off', false],
                  ['CogAT SAS 100–115', '50th–84th', 'Average to above average — typically below gifted threshold', false],
                ].map(([score, pct, note, highlight]) => (
                  <tr key={String(score)} className={highlight ? 'bg-indigo-50/40' : 'hover:bg-gray-50/50'}>
                    <td className="p-4 font-semibold text-gray-800 tabular-nums">{score}</td>
                    <td className="p-4 text-gray-600">{pct}</td>
                    <td className="p-4 text-gray-500">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Tools */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Free score lookup tools</h2>
          <p className="text-gray-500 mb-5">Interpret standardised test scores instantly.</p>
          <div className="grid sm:grid-cols-3 gap-4">
            <Link href="/us/cogat-score-lookup" className="border border-indigo-100 rounded-2xl p-5 hover:border-indigo-300 transition-colors bg-indigo-50/40">
              <div className="text-xs font-semibold text-indigo-600 mb-1">Free tool</div>
              <div className="font-bold text-gray-900 mb-1">CogAT Score Lookup</div>
              <div className="text-sm text-gray-500">SAS → national percentile → gifted eligibility</div>
            </Link>
            <Link href="/tools/map-percentile-calculator" className="border border-emerald-100 rounded-2xl p-5 hover:border-emerald-300 transition-colors bg-emerald-50/40">
              <div className="text-xs font-semibold text-emerald-600 mb-1">Free tool</div>
              <div className="font-bold text-gray-900 mb-1">MAP Percentile Calculator</div>
              <div className="text-sm text-gray-500">RIT score by grade → national percentile (Math &amp; Reading)</div>
            </Link>
            <Link href="/tools/pisa-score-lookup" className="border border-purple-100 rounded-2xl p-5 hover:border-purple-300 transition-colors bg-purple-50/40">
              <div className="text-xs font-semibold text-purple-600 mb-1">Free tool</div>
              <div className="font-bold text-gray-900 mb-1">PISA Score Lookup</div>
              <div className="text-sm text-gray-500">PISA score → proficiency level → country comparison</div>
            </Link>
          </div>
        </section>

        {/* Related blog guides */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">US gifted testing blog guides</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/blog/cogat-scores-explained', title: 'CogAT Scores Explained 2026', desc: 'What SAS 121 means + full chart' },
              { href: '/blog/nwea-map-scores-explained', title: 'NWEA MAP Scores by Grade', desc: 'What\'s average vs gifted by grade level' },
              { href: '/blog/gifted-program-testing-guide', title: 'US Gifted Program Testing Guide', desc: 'Exact thresholds and how to prepare' },
              { href: '/blog/cogat-vs-nwea-map-gifted', title: 'CogAT vs NWEA MAP for Gifted', desc: 'Which test matters more for placement' },
              { href: '/blog/how-to-prepare-gifted-test', title: 'How to Prepare for Gifted Testing', desc: 'What actually raises scores' },
              { href: '/blog/wisc-v-scores-explained', title: 'WISC-V Scores Explained', desc: 'Full IQ score guide for parents' },
            ].map(({ href, title, desc }) => (
              <Link key={href} href={href} className="border border-gray-100 rounded-xl p-4 hover:border-indigo-200 transition-colors">
                <div className="text-xs font-semibold text-indigo-600 mb-1">Guide</div>
                <div className="font-semibold text-gray-900 text-sm leading-snug">{title}</div>
                <div className="text-xs text-gray-500 mt-1">{desc}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-indigo-600 rounded-2xl p-10 sm:p-12">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold text-white mb-3">Measure your child&rsquo;s reasoning ability</h2>
            <p className="text-indigo-200 mb-8 text-lg leading-relaxed">
              Eduentry&rsquo;s free adaptive test measures verbal and non-verbal reasoning — the same abilities
              tested in CogAT — and gives an instant standardised score and percentile.
            </p>
            <Link href="/academic-assessment" className="inline-block bg-white text-indigo-600 px-7 py-3.5 rounded-xl font-semibold hover:bg-indigo-50 transition-colors">
              Start free assessment →
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  )
}
