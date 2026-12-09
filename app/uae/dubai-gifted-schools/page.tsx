import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'

const URL = 'https://eduentry.com/uae/dubai-gifted-schools'

export const metadata: Metadata = {
  title: 'Dubai Gifted Schools 2026: Programmes, CAT4 Requirements and How to Apply',
  description:
    'Which Dubai schools have gifted and talented programmes, what CAT4 scores they require, and how to find the best fit for a high-ability child. Covers GEMS, Taaleem, JESS, Dubai College and more.',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: 'Dubai Gifted Schools 2026: Programmes, CAT4 Requirements and How to Apply',
    description: 'Find Dubai schools with gifted programmes — CAT4 thresholds, KHDA ratings, curriculum types, and application process for high-ability children.',
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: 'UAE School Admissions', item: 'https://eduentry.com/uae' },
    { '@type': 'ListItem', position: 3, name: 'Dubai Gifted Schools', item: URL },
  ],
}

const FAQ = [
  {
    q: 'Which Dubai schools have the best gifted programmes?',
    a: 'Several schools in Dubai are known for structured gifted and talented provision, including JESS (Jumeirah English Speaking School), Dubai College, Repton School Dubai, Kings\' School Dubai, and select GEMS schools. The most reliable way to compare programmes is to read the school\'s most recent KHDA inspection report, specifically the section on "more able" and "gifted and talented" students — available free at khda.gov.ae.',
  },
  {
    q: 'What CAT4 score do Dubai gifted programmes require?',
    a: 'Most Dubai international schools with formal G&T programmes use a CAT4 Composite SAS of 115–120 as an initial screening threshold, with some requiring 125+ for the most selective enrichment tracks. However, CAT4 is typically one of several criteria — schools also consider achievement test results, portfolio evidence, and teacher recommendations.',
  },
  {
    q: 'How do I apply to a gifted programme at a Dubai school?',
    a: 'The process varies by school. At most UK-curriculum schools, gifted identification happens after the child is enrolled through the standard admissions process — the school administers CAT4 internally, usually at the start of Year 1 or upon joining. At some selective schools (e.g. Dubai College), the entrance exam and interview process effectively screens for high ability before admission.',
  },
  {
    q: 'What should I look for in a KHDA inspection report for gifted provision?',
    a: 'Look for explicit ratings on "provision for more able and gifted and talented students." An Outstanding KHDA-rated school should show evidence of: enrichment programmes and acceleration opportunities; differentiated planning for high-ability students; above-expected progress for the highest-attaining students; and links to external competitions or programmes (e.g. Maths Olympiad, Duke of Edinburgh).',
  },
]

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

export default function DubaiGiftedSchoolsPage() {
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
            <Link href="/uae" className="hover:text-gray-700">UAE School Admissions</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-700">Dubai Gifted Schools</span>
          </nav>
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 rounded-full px-4 py-1.5 text-sm font-medium mb-5 border border-emerald-100">
            Dubai · KHDA · CAT4 · G&T Programmes
          </div>
          <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">Dubai Gifted Schools 2026</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Dubai&rsquo;s international school landscape is large and varied — hundreds of schools across
            British, American, IB, and UAE Ministry of Education curricula. This guide focuses on how to
            identify schools with strong gifted and talented provision, what CAT4 scores matter, and
            how to use KHDA inspection reports to make an informed choice.
          </p>
        </header>

        {/* Types of schools */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Types of schools in Dubai for high-ability students</h2>
          <div className="grid gap-4">
            {[
              {
                type: 'Selective British curriculum schools',
                examples: 'Dubai College, Jumeirah College',
                desc: 'Entry by entrance exam and/or interview. These schools effectively act as academically selective grammar schools in the Dubai context. High CAT4 scores are expected rather than required — the entry process is the filter.',
                color: 'border-blue-100 bg-blue-50/30',
              },
              {
                type: 'Non-selective British schools with G&T programmes',
                examples: 'JESS, Repton, Kings\' School Dubai, Cranleigh',
                desc: 'Open admissions (subject to places) but with structured internal gifted programmes once enrolled. CAT4 is used to identify and stream students. KHDA Outstanding ratings are typical.',
                color: 'border-indigo-100 bg-indigo-50/30',
              },
              {
                type: 'GEMS and Taaleem network schools',
                examples: 'GEMS Wellington, GEMS World Academy, Taaleem schools',
                desc: 'Large school networks with varying gifted provision across campuses. Some GEMS schools have formal G&T designation; others use internal extension programmes. CAT4 Composite SAS 115–120 is a common internal threshold for G&T nomination.',
                color: 'border-emerald-100 bg-emerald-50/30',
              },
              {
                type: 'American curriculum schools',
                examples: 'American School of Dubai, Dubai American Academy',
                desc: 'May use CogAT instead of CAT4, or a combination of assessments. Gifted identification often leads to Gifted and Talented (G&T) pull-out programmes or Advanced Placement pathways from middle school.',
                color: 'border-purple-100 bg-purple-50/30',
              },
              {
                type: 'IB World Schools',
                examples: 'GEMS World Academy, Dwight, Nord Anglia',
                desc: 'IB programmes are inherently differentiated. Gifted provision is often embedded in the extended essay, Theory of Knowledge, and CAS components at Diploma level. Subject acceleration and enrichment vary by campus.',
                color: 'border-amber-100 bg-amber-50/30',
              },
            ].map(({ type, examples, desc, color }) => (
              <div key={type} className={`rounded-2xl border p-5 ${color}`}>
                <h3 className="font-bold text-gray-900 mb-1">{type}</h3>
                <div className="text-xs font-medium text-gray-500 mb-3">Examples: {examples}</div>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What to look for in KHDA reports */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">How to evaluate gifted provision using KHDA reports</h2>
          <p className="text-gray-700 leading-relaxed">
            Every Dubai school is inspected by KHDA (Knowledge and Human Development Authority), and inspection
            reports are published free at <strong>khda.gov.ae</strong>. When evaluating gifted provision,
            look specifically for the following:
          </p>
          <div className="space-y-3">
            {[
              { check: 'Rating for "more able" or "gifted and talented" students', what: 'Look for Outstanding or Good — anything lower suggests provision is not a school priority' },
              { check: 'Evidence of enrichment programmes', what: 'Maths Olympiad participation, science fairs, debating clubs, subject acceleration pathways' },
              { check: 'Differentiation in planning', what: 'Inspection reports note whether lesson planning shows extension activities for the highest-attaining students' },
              { check: 'Progress for highest-attaining students', what: 'Outstanding schools show above-expected progress for their most able students, not just average progress' },
              { check: 'Staff qualifications for G&T', what: 'Some schools have a designated G&T coordinator — inspection reports may reference this' },
            ].map(({ check, what }) => (
              <div key={check} className="border border-gray-100 rounded-xl p-4">
                <div className="font-semibold text-gray-900 text-sm mb-1">✓ {check}</div>
                <div className="text-sm text-gray-500">{what}</div>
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

        {/* Related blog guides */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Related guides</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/blog/dubai-gifted-schools-2026', title: 'Dubai Gifted Schools: Full Guide', desc: 'Top programmes and application process' },
              { href: '/blog/uae-gifted-programs-guide', title: 'UAE Gifted Education Guide', desc: 'How international schools identify high-ability students' },
              { href: '/blog/uae-cat4-test-guide', title: 'UAE CAT4 Test Guide', desc: 'Scores, stanines and school placement' },
            ].map(({ href, title, desc }) => (
              <Link key={href} href={href} className="border border-gray-100 rounded-xl p-4 hover:border-emerald-200 transition-colors">
                <div className="text-xs font-semibold text-emerald-600 mb-1">Guide</div>
                <div className="font-semibold text-gray-900 text-sm">{title}</div>
                <div className="text-xs text-gray-500 mt-1">{desc}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* Sibling links */}
        <section className="border border-gray-100 rounded-2xl p-6 bg-gray-50/50">
          <h2 className="text-lg font-bold text-gray-900 mb-4">More UAE guides</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/uae/cat4-test-guide', title: 'CAT4 Test Guide UAE', desc: 'SAS scores, stanines and school placement' },
              { href: '/uae/khda-school-admissions', title: 'KHDA School Admissions', desc: 'How to use KHDA inspection ratings' },
            ].map(({ href, title, desc }) => (
              <Link key={href} href={href} className="border border-gray-200 rounded-xl p-4 hover:border-emerald-200 hover:bg-white transition-colors">
                <div className="font-semibold text-gray-900 text-sm">{title}</div>
                <div className="text-xs text-gray-500 mt-1">{desc}</div>
              </Link>
            ))}
            <Link href="/uae" className="border border-amber-100 rounded-xl p-4 hover:border-amber-300 hover:bg-amber-50/40 transition-colors">
              <div className="font-semibold text-amber-700 text-sm">← UAE admissions hub</div>
              <div className="text-xs text-gray-500 mt-1">CAT4, Dubai schools, KHDA</div>
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-10 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Know your child&rsquo;s ability profile before school applications</h2>
          <p className="text-emerald-100 mb-6 text-sm leading-relaxed max-w-md mx-auto">
            Eduentry&rsquo;s free adaptive test measures verbal and non-verbal reasoning on the same scale as CAT4,
            giving you a standardised score and percentile to understand where your child stands.
          </p>
          <Link href="/academic-assessment" className="inline-block bg-white text-teal-600 px-8 py-4 rounded-xl font-semibold hover:bg-teal-50 transition-colors">
            Start free assessment →
          </Link>
        </section>
      </main>
      <PublicFooter />
    </div>
  )
}
