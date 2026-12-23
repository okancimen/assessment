import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import PisaLevelEstimator from '@/components/tools/PisaLevelEstimator'
import { PISA_LEVELS, COUNTRY_AVERAGES } from '@/lib/pisa-data'
import { AUTHOR_SCHEMA, AuthorByline } from '@/components/blog/Author'
import { REVIEWER_SCHEMA, ReviewedByStamp, ReviewedByBox } from '@/components/blog/ReviewedBy'

const URL = 'https://eduentry.com/tools/pisa-score-lookup'

export const metadata: Metadata = {
  title: { absolute: 'PISA Score Lookup: Level & Country Comparison | Eduentry' },
  description:
    'Enter a PISA score to see its proficiency level and how it compares with country averages in Reading, Mathematics and Science (PISA 2025).',
  keywords: 'PISA score lookup, PISA proficiency level calculator, PISA score meaning, PISA 2025 results, OECD PISA levels explained, PISA country comparison',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: 'PISA Score Lookup: Proficiency Level & Country Comparison Tool 2026',
    description: 'Look up any PISA score to see the proficiency level (Below 1 to Level 6) and how it compares to country averages from PISA 2025.',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'PISA Score Lookup Tool', description: 'Enter a PISA score to see the proficiency level and compare against international country averages.' },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://eduentry.com/tools' },
    { '@type': 'ListItem', position: 3, name: 'PISA Score Lookup', item: URL },
  ],
}

const WEB_APP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'PISA Score Lookup',
  url: URL,
  applicationCategory: 'EducationalApplication',
  description: 'Look up a PISA score to see the proficiency level (1–6), a plain-English description of what it means, and how it compares to PISA 2025 country averages.',
  operatingSystem: 'All',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

const FAQ = [
  {
    q: 'What is a good PISA score?',
    a: 'The OECD average in PISA 2025 was 463 in maths, 461 in reading and 482 in science, or 469 across the three. The OECD treats Level 2 (from about 420 points in maths) as the baseline for taking part in modern society, and Level 5 and above (from about 607 in maths) as top performance. The highest combined average was 579, for the four Chinese jurisdictions that took part, followed by Singapore with 553.',
  },
  {
    q: 'What does PISA Level 2 mean?',
    a: 'Level 2 (approximately 420–481) is the OECD\'s defined "baseline proficiency" — the minimum level needed for full participation in a knowledge-based economy. Students at Level 2 can apply basic knowledge in familiar contexts and recognise main ideas. OECD uses the percentage of students below Level 2 as a key indicator of educational inequality.',
  },
  {
    q: 'What is the difference between PISA Reading, Maths, and Science scores?',
    a: 'PISA tests 15-year-olds in three domains, each with its own scale and its own cut scores for the proficiency levels. The cut scores are similar but not identical. This tool uses the maths cut scores (Level 2 from about 420) for all three, so treat reading and science levels near a boundary as approximate. Science was the main focus of PISA 2025. PISA ran every three years until 2018; after 2025 it moves to a four-year cycle, with the next round in 2029.',
  },
  {
    q: 'How is PISA scored?',
    a: 'PISA scores are placed on a scale that was set with an OECD mean of 500 and a standard deviation of 100. Averages have fallen since: in 2025 they were 463 in maths, 461 in reading and 482 in science. The scale was originally anchored in 2000 for Reading, 2003 for Maths, and 2006 for Science, and has been maintained on a linked scale since. Individual students do not receive a score — PISA uses plausible values and matrix sampling — but reported national averages can be compared over time.',
  },
  {
    q: 'Which countries perform best in PISA?',
    a: 'In PISA 2025, four Chinese jurisdictions (Beijing, Shanghai, Jiangsu and Zhejiang) ranked first in maths (612) and science (597), and Singapore ranked first in reading (535). Among OECD members, Japan, South Korea and Estonia lead in maths. The UK averaged 498 across the three subjects against an OECD average of 469. The UAE averaged 448.',
  },
  {
    q: 'Can I use PISA scores to assess my own child?',
    a: 'PISA is a national/system-level assessment, not an individual test. Individual students cannot sit a PISA test. This tool is designed to help parents, teachers, and policymakers contextualise PISA-reported scores — for example, understanding what a country average means in terms of proficiency, or comparing an individual school\'s reported results against international benchmarks.',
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

export default function PisaScoreLookupPage() {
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
          <span className="text-[#1d1d1f]">PISA Score Lookup</span>
        </nav>

        {/* Hero */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-white text-[#4F46E5] rounded-full px-4 py-1.5 text-sm font-medium mb-5 border border-[#d2d2d7]">
            OECD · PISA 2025 · Reading · Maths · Science
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#1d1d1f] mb-4 leading-tight">
            PISA Score Lookup
          </h1>
          <p className="text-lg text-[#6e6e73] leading-relaxed max-w-2xl mb-5">
            Enter any PISA score to see the <strong className="text-[#1d1d1f]">proficiency level (Below 1 to Level 6)</strong>,
            a plain-English description of what students can do at that level, and how it compares to PISA 2025 country averages.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <AuthorByline />
            <span className="hidden sm:block text-[#d2d2d7]">|</span>
            <ReviewedByStamp />
          </div>
        </div>

        {/* Interactive tool */}
        <div className="mb-12">
          <PisaLevelEstimator />
        </div>

        {/* Proficiency level table */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#1d1d1f] mb-4">PISA proficiency levels explained</h2>
          <div className="bg-white rounded-2xl border border-[#d2d2d7] overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#f5f5f7]">
                <tr>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f]">Level</th>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f]">Score range</th>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f] hidden sm:table-cell">Description</th>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f] hidden md:table-cell">Can do</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5f5f7]">
                {[...PISA_LEVELS].reverse().map(({ level, key, scoreRange, description, canDo, color }) => (
                  <tr key={key} className={key === 'l5' || key === 'l6' ? 'bg-emerald-50/40' : key === 'below1' || key === 'l1' ? 'bg-amber-50/20' : 'hover:bg-[#f5f5f7]/50'}>
                    <td className={`p-4 font-bold ${color}`}>{level}</td>
                    <td className="p-4 text-[#6e6e73] tabular-nums">{scoreRange}</td>
                    <td className={`p-4 text-sm hidden sm:table-cell ${color}`}>{description}</td>
                    <td className="p-4 text-[#6e6e73] text-xs leading-relaxed hidden md:table-cell">{canDo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Country averages table */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#1d1d1f] mb-2">PISA 2025 country averages</h2>
          <p className="text-sm text-[#6e6e73] mb-4">Composite (Reading + Mathematics + Science) averages, rounded to the nearest whole number.</p>
          <div className="bg-white rounded-2xl border border-[#d2d2d7] overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#f5f5f7]">
                <tr>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f]">Country</th>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f]">Average score</th>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f] hidden sm:table-cell">Proficiency level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5f5f7]">
                {COUNTRY_AVERAGES.map(({ country, flag, avg }) => {
                  const lvl = avg >= 545 ? 'Level 4' : avg >= 482 ? 'Level 3' : avg >= 420 ? 'Level 2' : 'Level 1'
                  return (
                    <tr key={country} className={country === 'OECD Average' ? 'bg-indigo-50/40' : 'hover:bg-[#f5f5f7]/50'}>
                      <td className="p-4 font-semibold text-[#1d1d1f]">{flag} {country}</td>
                      <td className="p-4 text-[#6e6e73] tabular-nums font-medium">{avg}</td>
                      <td className="p-4 text-[#6e6e73] hidden sm:table-cell">{lvl}</td>
                    </tr>
                  )
                })}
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
          <h2 className="text-lg font-bold text-[#1d1d1f] mb-4">Related tools and guides</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/tools/cogat-score-lookup', title: 'CogAT Score Lookup', desc: 'CogAT SAS → national percentile → gifted eligibility' },
              { href: '/tools/cat4-score-lookup', title: 'CAT4 Score Lookup', desc: 'CAT4 SAS → Stanine → percentile (UK & UAE)' },
              { href: '/tools/map-percentile-calculator', title: 'NWEA MAP Percentile Calculator', desc: 'RIT score by grade → national percentile' },
              { href: '/us', title: 'US Gifted Program Testing Hub', desc: 'CogAT, MAP, gifted identification guide' },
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
