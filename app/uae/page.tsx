import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'

const URL = 'https://eduentry.com/uae'

export const metadata: Metadata = {
  title: 'UAE School Admissions & Gifted Testing Hub 2026 | Eduentry',
  description:
    'Complete guide to school admissions in the UAE: CAT4 test preparation and scores, Dubai gifted school programmes, KHDA inspections, and international school entrance in Dubai and Abu Dhabi.',
  keywords: 'UAE school admissions, CAT4 UAE, Dubai gifted schools, KHDA school admissions, UAE gifted programmes, CAT4 test guide UAE',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: 'UAE School Admissions & Gifted Testing Hub 2026 | Eduentry',
    description: 'CAT4 scores, Dubai gifted school programmes, KHDA admissions — complete guide to UAE school selection and gifted identification.',
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: 'UAE School Admissions', item: URL },
  ],
}

const CHILD_PAGES = [
  {
    href: '/uae/cat4-test-guide',
    title: 'CAT4 Test Guide UAE',
    desc: 'SAS scores, stanines, school placement cut-offs, and how Dubai and Abu Dhabi schools use CAT4 results.',
    icon: '📊',
    color: 'bg-indigo-50 border-indigo-100 hover:border-indigo-300',
    accent: 'text-indigo-700',
  },
  {
    href: '/uae/dubai-gifted-schools',
    title: 'Dubai Gifted Schools 2026',
    desc: 'Which Dubai schools have gifted and talented programmes, entry requirements, and how to find the right fit.',
    icon: '🏫',
    color: 'bg-emerald-50 border-emerald-100 hover:border-emerald-300',
    accent: 'text-emerald-700',
  },
  {
    href: '/uae/khda-school-admissions',
    title: 'KHDA School Admissions',
    desc: 'How KHDA inspection ratings work, what they mean for school selection, and how to use them when applying.',
    icon: '📋',
    color: 'bg-amber-50 border-amber-100 hover:border-amber-300',
    accent: 'text-amber-700',
  },
]

const KEY_FACTS = [
  { label: 'Main assessment tool', value: 'CAT4 (GL Assessment)', note: 'Used by most Dubai international schools' },
  { label: 'CAT4 scale', value: 'Mean 100, SD 15 (SAS)', note: 'Same scale as UK 11+ and CogAT' },
  { label: 'Gifted threshold', value: 'SAS 115–120+ (84th–91st percentile)', note: 'Varies by school programme' },
  { label: 'School regulator', value: 'KHDA (Dubai) · ADEK (Abu Dhabi)', note: 'Inspection reports publicly available' },
  { label: 'Curriculum types', value: 'British, American, IB, MoE', note: 'Each has different entry processes' },
]

export default function UaeHubPage() {
  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <PublicNav />

      <main className="max-w-4xl mx-auto px-6 py-16">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-10">
          <Link href="/" className="hover:text-gray-600">Home</Link>
          <span className="mx-2">›</span>
          <span className="text-gray-700">UAE School Admissions</span>
        </nav>

        {/* Hero */}
        <section className="mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 rounded-full px-4 py-1.5 text-sm font-medium mb-7 border border-amber-100">
            Dubai · Abu Dhabi · CAT4 · KHDA
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            UAE School Admissions &amp; Gifted Testing
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-2xl">
            Most international schools in Dubai and Abu Dhabi use <strong>CAT4</strong> (Cognitive Abilities Test)
            to assess academic potential. CAT4 scores determine class placement, identify gifted students, and
            sometimes influence admissions decisions at selective schools. This hub covers everything you need to
            understand your child&rsquo;s CAT4 results, find the right school programme, and navigate KHDA admissions.
          </p>
        </section>

        {/* Child page cards */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">UAE guides</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {CHILD_PAGES.map(({ href, title, desc, icon, color, accent }) => (
              <Link key={href} href={href} className={`rounded-2xl border p-6 transition-colors ${color}`}>
                <div className="text-3xl mb-4">{icon}</div>
                <h3 className={`font-bold text-lg mb-2 ${accent}`}>{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                <div className={`mt-4 text-xs font-semibold ${accent}`}>Read guide →</div>
              </Link>
            ))}
          </div>
        </section>

        {/* Key facts */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Key facts about UAE school assessments</h2>
          <div className="rounded-2xl border border-gray-100 overflow-hidden">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-gray-50">
                {KEY_FACTS.map(({ label, value, note }) => (
                  <tr key={label} className="hover:bg-gray-50/50">
                    <td className="p-4 font-medium text-gray-700 w-[30%]">{label}</td>
                    <td className="p-4 font-semibold text-gray-900">{value}</td>
                    <td className="p-4 text-gray-400 text-xs">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* CAT4 overview */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Why CAT4 matters in UAE schools</h2>
          <div className="prose prose-gray max-w-none text-gray-700 space-y-4">
            <p>
              CAT4 (Cognitive Abilities Test, 4th Edition) is published by GL Assessment and used by hundreds
              of international schools in Dubai, Abu Dhabi, and across the region. Unlike curriculum-based tests,
              CAT4 measures four types of reasoning:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 not-prose">
              {[
                { battery: 'Verbal Battery', desc: 'Word relationships, verbal analogies — predicts success in language-based subjects' },
                { battery: 'Quantitative Battery', desc: 'Number sequences, relationships — predicts maths and science performance' },
                { battery: 'Non-Verbal Battery', desc: 'Pattern completion, matrices — curriculum-independent reasoning ability' },
                { battery: 'Spatial Battery', desc: 'Mental rotation, 2D/3D visualisation — predicts design, engineering, sport' },
              ].map(({ battery, desc }) => (
                <div key={battery} className="border border-gray-100 rounded-xl p-4">
                  <div className="font-semibold text-gray-900 text-sm mb-1">{battery}</div>
                  <div className="text-xs text-gray-500">{desc}</div>
                </div>
              ))}
            </div>
            <p>
              Each battery produces a Standardised Age Score (SAS) on the mean-100, SD-15 scale — the same
              scale used in UK 11+ testing and the US CogAT. This makes cross-country comparisons straightforward
              for children who have been tested in multiple countries.
            </p>
          </div>
        </section>

        {/* CAT4 score table */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">CAT4 SAS scores: what they mean</h2>
          <div className="rounded-xl border border-gray-100 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-700">SAS range</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Stanine</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Band</th>
                  <th className="text-left p-4 font-semibold text-gray-700">School implication</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  ['127+', '9', 'Very high', 'Gifted programme eligibility'],
                  ['119–126', '8', 'Well above average', 'Gifted/G&T consideration'],
                  ['112–118', '7', 'Above average', 'Top sets / advanced pathway'],
                  ['104–111', '6', 'Above average', 'Standard advanced set'],
                  ['96–103', '5', 'Average', 'On-level placement'],
                  ['89–95', '4', 'Below average', 'Standard level / support check'],
                  ['< 89', '1–3', 'Below average', 'Learning support review'],
                ].map(([sas, stanine, band, impl]) => (
                  <tr key={sas} className={sas === '127+' || sas === '119–126' ? 'bg-indigo-50/40 hover:bg-indigo-50' : 'hover:bg-gray-50/50'}>
                    <td className="p-4 font-semibold text-gray-800 tabular-nums">{sas}</td>
                    <td className="p-4 text-gray-600">{stanine}</td>
                    <td className="p-4 text-gray-600">{band}</td>
                    <td className="p-4 text-gray-500">{impl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Tools */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Free CAT4 score tools</h2>
          <p className="text-gray-500 mb-5">Interpret your child&rsquo;s CAT4 results instantly — no login required.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/tools/cat4-score-lookup" className="border border-indigo-100 rounded-2xl p-5 hover:border-indigo-300 transition-colors bg-indigo-50/40">
              <div className="text-xs font-semibold text-indigo-600 mb-1">Free tool</div>
              <div className="font-bold text-gray-900 mb-1">CAT4 Score Lookup</div>
              <div className="text-sm text-gray-500">Enter a Composite SAS to see the Stanine (1–9), percentile, and school placement meaning</div>
              <div className="mt-3 text-xs font-semibold text-indigo-700">Look up a CAT4 score →</div>
            </Link>
            <Link href="/tools/11-plus-sas-checker" className="border border-purple-100 rounded-2xl p-5 hover:border-purple-300 transition-colors bg-purple-50/40">
              <div className="text-xs font-semibold text-purple-600 mb-1">Free tool</div>
              <div className="font-bold text-gray-900 mb-1">11+ SAS Score Checker</div>
              <div className="text-sm text-gray-500">Check a GL Assessment SAS against UK grammar school cut-off thresholds by region</div>
              <div className="mt-3 text-xs font-semibold text-purple-700">Check 11+ SAS →</div>
            </Link>
          </div>
        </section>

        {/* Related blog guides */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">UAE school guides</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/blog/uae-cat4-test-guide', title: 'UAE CAT4 Test Guide 2026', desc: 'SAS scores, stanines and school placement' },
              { href: '/blog/dubai-gifted-schools-2026', title: 'Dubai Gifted Schools 2026', desc: 'Top programmes and how to apply' },
              { href: '/blog/uae-gifted-programs-guide', title: 'UAE Gifted Education Guide', desc: 'How international schools identify high-ability students' },
              { href: '/blog/uae-british-curriculum-school-admissions', title: 'UAE British School Admissions', desc: 'GEMS, JESS, Dubai College and more' },
              { href: '/blog/uae-international-school-entrance-exams', title: 'UAE Entrance Exams', desc: 'What tests different school types use' },
            ].map(({ href, title, desc }) => (
              <Link key={href} href={href} className="border border-gray-100 rounded-xl p-4 hover:border-amber-200 transition-colors">
                <div className="text-xs font-semibold text-amber-600 mb-1">Guide</div>
                <div className="font-semibold text-gray-900 text-sm leading-snug">{title}</div>
                <div className="text-xs text-gray-500 mt-1">{desc}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-10 sm:p-12">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold text-white mb-3">Test your child&rsquo;s CAT4-equivalent abilities</h2>
            <p className="text-amber-100 mb-8 text-lg leading-relaxed">
              Eduentry&rsquo;s free adaptive assessment measures verbal, non-verbal reasoning, English and maths
              — the same abilities tested in CAT4. Get a standardised score and percentile to understand where
              your child stands before school entry.
            </p>
            <Link href="/academic-assessment" className="inline-block bg-white text-orange-600 px-7 py-3.5 rounded-xl font-semibold hover:bg-orange-50 transition-colors">
              Start free assessment →
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  )
}
