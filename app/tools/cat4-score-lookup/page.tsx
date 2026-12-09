import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import Cat4ScoreLookup from '@/components/tools/Cat4ScoreLookup'
import { CAT4_STANINE_TABLE } from '@/lib/cat4-data'
import { AUTHOR_SCHEMA, AuthorByline } from '@/components/blog/Author'
import { REVIEWER_SCHEMA, ReviewedByStamp, ReviewedByBox } from '@/components/blog/ReviewedBy'

const URL = 'https://eduentry.com/tools/cat4-score-lookup'

export const metadata: Metadata = {
  title: 'CAT4 Score Lookup: SAS to Stanine & Percentile Calculator 2026',
  description:
    'Enter your child\'s CAT4 Composite SAS to instantly see their Stanine (1–9), national percentile, and what it means for school placement and gifted programmes in the UK and UAE.',
  keywords: 'CAT4 score lookup, CAT4 SAS stanine calculator, CAT4 percentile, CAT4 score meaning, GL Assessment CAT4 results, UAE CAT4 gifted',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: 'CAT4 Score Lookup: SAS to Stanine & Percentile Calculator 2026',
    description: 'CAT4 SAS → Stanine → Percentile in seconds. Free tool for UK and UAE parents.',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'CAT4 Score Lookup Tool', description: 'Enter a CAT4 Composite SAS to see the Stanine, percentile and school placement meaning instantly.' },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://eduentry.com/tools' },
    { '@type': 'ListItem', position: 3, name: 'CAT4 Score Lookup', item: URL },
  ],
}

const WEB_APP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'CAT4 Score Lookup',
  url: URL,
  applicationCategory: 'EducationalApplication',
  description: 'Enter a CAT4 Composite SAS to see the Stanine (1–9), approximate national percentile, and what it means for UK and UAE school placement.',
  operatingSystem: 'All',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' },
}

const FAQ = [
  {
    q: 'What is a good CAT4 score?',
    a: 'The national average Composite SAS is 100. A score of 112–118 (Stanine 7) is above average; 119–126 (Stanine 8) is in the gifted/G&T identification range for most UK and UAE schools; 127+ (Stanine 9, top 4%) qualifies for the most selective gifted programmes.',
  },
  {
    q: 'What does CAT4 Stanine 8 mean?',
    a: 'Stanine 8 corresponds to an SAS of 119–126 and the 89th–95th percentile nationally. This is in the G&T identification range for most GEMS, Taaleem and Innoventures schools in the UAE, and the gifted/top-set band in most UK independent schools.',
  },
  {
    q: 'How is the CAT4 SAS calculated?',
    a: 'CAT4 is an age-standardised test: your child\'s raw score is converted to a Standardised Age Score (SAS) relative to their peers born in the same month. The SAS has a fixed mean of 100 and standard deviation of 15. This means a 7-year-old and an 11-year-old with SAS 115 have exactly the same relative standing among their age groups.',
  },
  {
    q: 'Is CAT4 the same as an IQ test?',
    a: 'CAT4 is a group-administered screening tool that measures reasoning ability across four domains (Verbal, Quantitative, Non-Verbal, Spatial). It is a strong predictor of academic performance but is not a clinical intelligence test like a WISC-V. A very high CAT4 Composite may warrant a full psychoeducational assessment for formal gifted ID.',
  },
  {
    q: 'What is the difference between CAT4 SAS and stanine?',
    a: 'The SAS is a continuous scale (typically 70–140, mean 100). The stanine (1–9) is a simplified 9-point classification derived from the SAS. Schools and parents find stanines easier to interpret; the SAS provides more precision. Both are age-adjusted to the same national norm group.',
  },
  {
    q: 'How do UAE schools use CAT4 scores for gifted identification?',
    a: 'UAE international schools (GEMS, Taaleem, Innoventures, SABIS) typically use CAT4 as the primary screening tool for Gifted and Talented (G&T) programmes. Most begin nomination at Composite SAS 115–120 (Stanine 7–8). A Stanine 9 (SAS 127+) usually triggers a referral for individual psychoeducational assessment. Single-battery scores 125+ can qualify for domain-specific enrichment tracks.',
  },
]

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function Cat4ScoreLookupPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEB_APP_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(AUTHOR_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(REVIEWER_SCHEMA) }} />
      <PublicNav />

      <main className="max-w-3xl mx-auto px-6 py-16">
        {/* Breadcrumb */}
        <nav className="text-sm text-[#6e6e73] mb-8">
          <Link href="/" className="hover:text-[#1d1d1f]">Home</Link>
          <span className="mx-2">›</span>
          <Link href="/tools" className="hover:text-[#1d1d1f]">Tools</Link>
          <span className="mx-2">›</span>
          <span className="text-[#1d1d1f]">CAT4 Score Lookup</span>
        </nav>

        {/* Hero */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-white text-[#4F46E5] rounded-full px-4 py-1.5 text-sm font-medium mb-5 border border-[#d2d2d7]">
            UK · UAE · GL Assessment
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#1d1d1f] mb-4 leading-tight">
            CAT4 Score Lookup
          </h1>
          <p className="text-lg text-[#6e6e73] leading-relaxed max-w-2xl mb-5">
            Enter your child&apos;s CAT4 Composite SAS to instantly see their <strong className="text-[#1d1d1f]">Stanine (1–9)</strong>,
            national percentile, and what it means for school placement and gifted programmes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <AuthorByline />
            <span className="hidden sm:block text-[#d2d2d7]">|</span>
            <ReviewedByStamp />
          </div>
        </div>

        {/* Interactive tool */}
        <div className="mb-12">
          <Cat4ScoreLookup />
        </div>

        {/* Reference table */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#1d1d1f] mb-4">Full CAT4 SAS → Stanine → Percentile table</h2>
          <div className="bg-white rounded-2xl border border-[#d2d2d7] overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#f5f5f7]">
                <tr>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f]">SAS range</th>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f]">Stanine</th>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f] hidden sm:table-cell">Percentile</th>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f] hidden md:table-cell">School meaning</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5f5f7]">
                {CAT4_STANINE_TABLE.map(({ sas, stanine, percentile, meaning }) => (
                  <tr key={sas} className={stanine >= 8 ? 'bg-indigo-50/40' : 'hover:bg-[#f5f5f7]/50'}>
                    <td className="p-4 font-semibold text-[#1d1d1f] tabular-nums">{sas}</td>
                    <td className="p-4 text-[#1d1d1f] font-medium">{stanine}</td>
                    <td className="p-4 text-[#6e6e73] tabular-nums hidden sm:table-cell">{percentile}</td>
                    <td className="p-4 text-[#6e6e73] hidden md:table-cell">{meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12 space-y-4">
          <h2 className="text-2xl font-bold text-[#1d1d1f]">Frequently asked questions</h2>
          {FAQ.map(({ q, a }) => (
            <details key={q} className="group bg-white border border-[#d2d2d7] rounded-2xl overflow-hidden">
              <summary className="flex items-center justify-between p-5 cursor-pointer list-none select-none hover:bg-[#f5f5f7] transition-colors">
                <span className="font-semibold text-[#1d1d1f] pr-4">{q}</span>
                <svg className="w-4 h-4 text-[#6e6e73] flex-shrink-0 group-open:rotate-180 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 pb-5 pt-1 border-t border-[#f5f5f7]">
                <p className="text-sm text-[#6e6e73] leading-relaxed">{a}</p>
              </div>
            </details>
          ))}
        </section>

        {/* E-E-A-T reviewer */}
        <div className="mb-8">
          <ReviewedByBox />
        </div>

        {/* Related links */}
        <section className="bg-white rounded-2xl border border-[#d2d2d7] p-6">
          <h2 className="text-lg font-bold text-[#1d1d1f] mb-4">Related guides and tools</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/uae', title: 'UAE School Admissions Hub', desc: 'CAT4, Dubai gifted schools, KHDA guide' },
              { href: '/uae/cat4-test-guide', title: 'CAT4 Test Guide UAE 2026', desc: 'What UAE schools do with your child\'s scores' },
              { href: '/uae/dubai-gifted-schools', title: 'Dubai Gifted Schools 2026', desc: 'Which schools have gifted programmes' },
              { href: '/tools/cogat-score-lookup', title: 'CogAT Score Lookup', desc: 'US CogAT SAS → percentile → gifted eligibility' },
            ].map(({ href, title, desc }) => (
              <Link key={href} href={href} className="border border-[#d2d2d7] rounded-xl p-4 hover:border-[#4F46E5]/30 transition-colors">
                <div className="font-semibold text-[#1d1d1f] text-sm">{title}</div>
                <div className="text-xs text-[#6e6e73] mt-1">{desc}</div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  )
}
