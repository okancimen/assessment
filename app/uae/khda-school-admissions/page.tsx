import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'

const URL = 'https://eduentry.com/uae/khda-school-admissions'

export const metadata: Metadata = {
  title: 'KHDA School Admissions Dubai 2026: How Inspection Ratings Work and What They Mean',
  description:
    'Complete guide to KHDA school inspection ratings in Dubai — Outstanding, Very Good, Good, Acceptable and what each means for school selection. How to read a KHDA report and use it in admissions decisions.',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: 'KHDA School Admissions Dubai 2026: How Inspection Ratings Work and What They Mean',
    description: 'KHDA inspection ratings explained — Outstanding to Acceptable, what to look for in a report, how ratings affect admissions, and Abu Dhabi\'s ADEK equivalent.',
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: 'UAE School Admissions', item: 'https://eduentry.com/uae' },
    { '@type': 'ListItem', position: 3, name: 'KHDA School Admissions', item: URL },
  ],
}

const FAQ = [
  {
    q: 'What does KHDA stand for?',
    a: 'KHDA stands for Knowledge and Human Development Authority — the Dubai government body that regulates and inspects private schools in Dubai. It is roughly equivalent to Ofsted in England. KHDA rates schools using five categories: Outstanding, Very Good, Good, Acceptable, and Weak. All inspection reports are published on the KHDA website (khda.gov.ae) and are free to access.',
  },
  {
    q: 'What is the equivalent of KHDA in Abu Dhabi?',
    a: 'In Abu Dhabi, private schools are regulated and inspected by ADEK (Abu Dhabi Department of Education and Knowledge). ADEK uses a similar inspection framework and publishes school inspection reports publicly. The rating scale is comparable to KHDA\'s.',
  },
  {
    q: 'Is a KHDA Outstanding school always the right choice for a gifted child?',
    a: 'Not necessarily. An Outstanding KHDA rating covers overall school quality across many dimensions. For gifted provision specifically, look at the section of the report that explicitly addresses "more able" and "gifted and talented" students — an Outstanding overall school may still have weak dedicated provision for high-ability children. Conversely, a Very Good school may have an exceptional G&T programme.',
  },
  {
    q: 'How often are Dubai schools inspected by KHDA?',
    a: 'Most Dubai schools are inspected annually by KHDA, with the inspection schedule based on a risk-assessment model — schools with higher ratings may be inspected less frequently. Reports are typically published within a few months of the inspection. Always check the inspection date when reading a report, as a school\'s rating may have changed significantly from the most recent published report.',
  },
  {
    q: 'Can a school\'s KHDA rating change?',
    a: 'Yes, frequently. Schools can improve significantly between inspections (particularly after a change of leadership or significant investment) or decline. Some schools have moved from Good to Outstanding in a single inspection cycle. Treat the KHDA rating as a data point, not a permanent label — the inspection report itself contains more nuance than the headline rating.',
  },
]

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

const RATING_TIERS = [
  {
    rating: 'Outstanding',
    color: 'bg-emerald-50 border-emerald-200',
    accent: 'text-emerald-700',
    desc: 'The highest KHDA rating. These schools demonstrate excellent student outcomes, strong leadership, and high-quality teaching and learning. For gifted students, Outstanding schools typically show above-expected progress for the highest-attaining pupils and structured enrichment provision.',
  },
  {
    rating: 'Very Good',
    color: 'bg-blue-50 border-blue-200',
    accent: 'text-blue-700',
    desc: 'Strong schools with good student outcomes and effective teaching. Many very popular and academically strong schools in Dubai hold a Very Good rating. The gap between Very Good and Outstanding is often marginal and relates to specific inspection criteria rather than overall experience.',
  },
  {
    rating: 'Good',
    color: 'bg-indigo-50 border-indigo-200',
    accent: 'text-indigo-700',
    desc: 'Satisfactory overall quality. Good schools meet KHDA standards and provide an adequate education, but may lack the depth of enrichment or differentiation found in higher-rated schools.',
  },
  {
    rating: 'Acceptable',
    color: 'bg-amber-50 border-amber-200',
    accent: 'text-amber-700',
    desc: 'Minimum standards met but areas requiring improvement identified. Acceptable schools are typically monitored more closely and expected to submit improvement plans. Families should read the full report carefully to understand specific weaknesses.',
  },
  {
    rating: 'Weak',
    color: 'bg-red-50 border-red-200',
    accent: 'text-red-700',
    desc: 'Significant concerns across multiple areas. Schools rated Weak are subject to formal improvement procedures and closer KHDA oversight. Families considering these schools should seek very recent information on what changes have been made since the inspection.',
  },
]

export default function KhdaSchoolAdmissionsPage() {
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
            <span className="text-gray-700">KHDA School Admissions</span>
          </nav>
          <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 rounded-full px-4 py-1.5 text-sm font-medium mb-5 border border-amber-100">
            Dubai · KHDA · School Inspection Ratings
          </div>
          <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">KHDA School Admissions Dubai</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            KHDA (Knowledge and Human Development Authority) inspects and rates every private school in Dubai.
            Understanding how to read KHDA reports — and what the ratings actually mean for different types
            of families — is essential to making an informed school choice.
          </p>
        </header>

        {/* What KHDA is */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">What KHDA inspection reports cover</h2>
          <p className="text-gray-700 leading-relaxed">
            KHDA inspection reports assess schools across six broad areas, each rated separately:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              'Students\' overall achievement',
              'Students\' personal and social development',
              'Teaching and assessment',
              'Curriculum',
              'The protection and care of students',
              'Leadership and management',
            ].map(area => (
              <div key={area} className="border border-gray-100 rounded-xl p-3 text-sm text-gray-700 flex items-center gap-2">
                <span className="text-amber-400 text-base">◆</span>
                {area}
              </div>
            ))}
          </div>
          <p className="text-gray-700 leading-relaxed">
            Within "students&rsquo; overall achievement," the report typically includes a sub-section specifically
            for high-ability and gifted students — this is the most important section for families of
            academically strong children.
          </p>
        </section>

        {/* Rating tiers */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">KHDA rating tiers explained</h2>
          <div className="space-y-4">
            {RATING_TIERS.map(({ rating, color, accent, desc }) => (
              <div key={rating} className={`rounded-2xl border p-5 ${color}`}>
                <div className={`font-bold text-lg mb-2 ${accent}`}>{rating}</div>
                <p className="text-sm text-gray-700 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How to read a KHDA report */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">How to read a KHDA report for gifted provision</h2>
          <div className="space-y-4">
            {[
              { step: '1', title: 'Find the report', text: 'Go to khda.gov.ae, search for the school, and download the most recent inspection report. Check the inspection date — anything more than 2 years old may not reflect the current school.' },
              { step: '2', title: 'Check the headline rating', text: 'Note the overall rating (Outstanding / Very Good / Good / Acceptable / Weak) but do not stop there.' },
              { step: '3', title: 'Find the "more able" section', text: 'Search or scan for terms like "more able," "gifted and talented," "high attaining," or "higher achievers." This section will describe what the school does for its highest-ability students specifically.' },
              { step: '4', title: 'Look for concrete evidence', text: 'Outstanding G&T provision is backed by evidence: specific enrichment programmes, acceleration examples, measurable above-expected progress. Vague statements ("teachers support all learners") without evidence are a red flag.' },
              { step: '5', title: 'Review the CAT4 usage section', text: 'Some reports reference how assessment data (including CAT4) is used to inform teaching. Reports that mention CAT4 specifically being used to identify and support high-ability students indicate stronger provision.' },
            ].map(({ step, title, text }) => (
              <div key={step} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-100 text-amber-700 font-bold text-sm flex items-center justify-center">{step}</div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">{title}</div>
                  <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
                </div>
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
              { href: '/uae/cat4-test-guide', title: 'CAT4 Test Guide UAE', desc: 'SAS scores, stanines and school placement' },
              { href: '/uae/dubai-gifted-schools', title: 'Dubai Gifted Schools 2026', desc: 'Which schools have gifted programmes' },
            ].map(({ href, title, desc }) => (
              <Link key={href} href={href} className="border border-gray-200 rounded-xl p-4 hover:border-amber-200 hover:bg-white transition-colors">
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
        <section className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-10 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Understand your child&rsquo;s ability profile before applying</h2>
          <p className="text-orange-100 mb-6 text-sm leading-relaxed max-w-md mx-auto">
            Eduentry&rsquo;s free assessment gives a standardised verbal and non-verbal reasoning score —
            comparable to CAT4 — so you know where your child stands before Dubai school admissions.
          </p>
          <Link href="/academic-assessment" className="inline-block bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold hover:bg-orange-50 transition-colors">
            Start free assessment →
          </Link>
        </section>
      </main>
      <PublicFooter />
    </div>
  )
}
