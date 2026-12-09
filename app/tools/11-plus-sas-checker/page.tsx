import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import ElevenPlusSasChecker from '@/components/tools/ElevenPlusSasChecker'
import { SAS_PERCENTILE_TABLE, REGIONAL_CUTOFFS } from '@/lib/eleven-plus-data'
import { AUTHOR_SCHEMA, AuthorByline } from '@/components/blog/Author'
import { REVIEWER_SCHEMA, ReviewedByStamp, ReviewedByBox } from '@/components/blog/ReviewedBy'

const URL = 'https://eduentry.com/tools/11-plus-sas-checker'

export const metadata: Metadata = {
  title: '11+ SAS Score Checker: Percentile & Grammar School Cut-Off Tool 2026',
  description:
    'Enter your child\'s 11+ Standardised Age Score (SAS) to see the national percentile and whether it meets grammar school cut-off thresholds in Buckinghamshire, Sutton, Kent, Essex and more.',
  keywords: '11 plus SAS score checker, 11+ percentile calculator, grammar school cut off scores 2026, 11+ pass mark UK, GL Assessment SAS percentile',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: '11+ SAS Score Checker: Percentile & Grammar School Cut-Off Tool 2026',
    description: 'Check your child\'s 11+ SAS against grammar school cut-off thresholds across Bucks, Sutton, Kent, Herts and more. Free tool.',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: '11+ SAS Score Checker', description: 'Enter an 11+ SAS score to see the percentile and whether it clears grammar school cut-offs by region.' },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://eduentry.com/tools' },
    { '@type': 'ListItem', position: 3, name: '11+ SAS Checker', item: URL },
  ],
}

const WEB_APP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: '11+ SAS Score Checker',
  url: URL,
  applicationCategory: 'EducationalApplication',
  description: 'Check an 11+ GL Assessment SAS score against national percentiles and indicative grammar school cut-off thresholds by region.',
  operatingSystem: 'All',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' },
}

const FAQ = [
  {
    q: 'What SAS score do I need to pass the 11+?',
    a: 'There is no single national pass mark. Grammar schools set their own thresholds, which change each year based on demand. As a guide: most schools in Sutton, Hertfordshire, Redbridge, and Wirral use around SAS 111 (77th percentile); Buckinghamshire uses approximately SAS 121 (92nd percentile); highly selective London schools like QE Boys Barnet operate at SAS 119+ in practice.',
  },
  {
    q: 'What is a good 11+ SAS score?',
    a: 'An SAS of 100 is exactly average. For grammar school eligibility, you typically need SAS 111+ (77th percentile) for most consortium areas, SAS 115+ for more competitive schools, and SAS 121+ for Buckinghamshire. Top scores (SAS 130+, 98th percentile) are needed only for the most superselective schools.',
  },
  {
    q: 'What is the difference between GL Assessment and CEM 11+ scores?',
    a: 'The two main 11+ test providers are GL Assessment and CEM (Centre for Evaluation and Monitoring, run by Durham University). Both produce a Standardised Age Score on a mean-100 scale, but CEM uses a different subject mix (Verbal Reasoning plus Numerical Reasoning and sometimes Spatial) and a different underlying norm group. This tool is calibrated for GL Assessment SAS scores, which are used in Sutton, Redbridge, Hertfordshire, Wirral, Trafford and several Kent schools.',
  },
  {
    q: 'How is the 11+ SAS calculated by GL Assessment?',
    a: 'GL Assessment calculates a child\'s raw score across the 11+ papers, then age-adjusts it against a nationally representative sample to produce an SAS with mean 100 and standard deviation 15. Children born in September score against September-born peers; children born in August score against August-born peers. This adjustment makes the score fair regardless of when in the school year a child was born.',
  },
  {
    q: 'Can I use this tool for Buckinghamshire?',
    a: 'Yes — select Buckinghamshire from the region dropdown. Note that Bucks uses its own GL Assessment SAS test, and the threshold (approximately SAS 121) is a commonly cited figure based on historical results. The actual qualifying score is set annually and all qualifying children are ranked by score.',
  },
  {
    q: 'My child scored below 111 — does that rule out grammar schools?',
    a: 'Not necessarily. Some Kent grammar schools have thresholds as low as SAS 107–110 depending on the specific school and catchment. It is always worth contacting individual schools, checking their latest admissions policy, and understanding whether they use a simple threshold or a ranked system.',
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

function SasBandsChart() {
  const MIN = 85, MAX = 140, RANGE = MAX - MIN
  const W = 640, CHART_W = W, BAR_H = 44, TOP = 36, BOTTOM = 26, H = TOP + BAR_H + BOTTOM

  const toX = (s: number) => (Math.max(MIN, Math.min(s, MAX)) - MIN) / RANGE * CHART_W
  const bandW = (from: number, to: number) => toX(Math.min(to, MAX)) - toX(Math.max(from, MIN))

  const bands = [
    { from: MIN, to: 99,  label: 'Below average', short: 'Below avg',  fill: '#e5e7eb', text: '#6b7280' },
    { from: 100, to: 105, label: 'Average',        short: 'Average',   fill: '#bfdbfe', text: '#1e40af' },
    { from: 106, to: 110, label: 'Kent range',     short: 'Kent',      fill: '#93c5fd', text: '#1e40af' },
    { from: 111, to: 114, label: 'Borderline',     short: '±',         fill: '#818cf8', text: 'white'   },
    { from: 115, to: 120, label: 'Selective',      short: 'Select.',   fill: '#7c3aed', text: 'white'   },
    { from: 121, to: 129, label: 'Bucks / Herts',  short: 'Bucks+',   fill: '#5b21b6', text: 'white'   },
    { from: 130, to: MAX, label: 'Super-selective', short: 'Top 2%',   fill: '#059669', text: 'white'   },
  ]

  const ticks = [100, 111, 115, 121, 130]

  const ariaLabel = 'SAS score bands: below 100 is below average; 106–110 is Kent-range; 111–114 is borderline for most grammar schools; 115–120 is competitive; 121+ meets Buckinghamshire / highly selective thresholds; 130+ is top 2% super-selective.'

  return (
    <figure className="my-5 rounded-xl border border-[#d2d2d7] bg-white p-3 sm:p-4">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} className="w-full">
        <title>11+ SAS Score Bands — Grammar School Thresholds 2026</title>
        {bands.map((b) => {
          const x1 = toX(b.from), w = bandW(b.from, b.to + 1), cx = x1 + w / 2
          return (
            <g key={b.from}>
              <rect x={x1} y={TOP} width={w} height={BAR_H} fill={b.fill} />
              {/* label above bar when wide enough */}
              {w >= 55 && (
                <text x={cx} y={TOP - 8} textAnchor="middle" fontSize={10} fill="#374151" fontWeight="600">
                  {w >= 85 ? b.label : b.short}
                </text>
              )}
              {/* in-bar label for narrow bands */}
              {w < 55 && w >= 24 && (
                <text x={cx} y={TOP + BAR_H / 2 + 4} textAnchor="middle" fontSize={9} fill={b.text} fontWeight="700">{b.short}</text>
              )}
            </g>
          )
        })}
        {/* threshold tick marks */}
        {ticks.map(s => {
          const x = toX(s)
          return (
            <g key={s}>
              <line x1={x} y1={TOP - 2} x2={x} y2={TOP + BAR_H + 8} stroke="#6b7280" strokeWidth={1} strokeDasharray="3,2" />
              <text x={x} y={TOP + BAR_H + 20} textAnchor="middle" fontSize={10} fill="#374151" fontWeight="500">{s}</text>
            </g>
          )
        })}
        {/* scale end labels */}
        <text x={toX(MIN) + 2} y={TOP + BAR_H + 20} textAnchor="start" fontSize={10} fill="#9ca3af">{MIN}</text>
        <text x={toX(MAX) - 2} y={TOP + BAR_H + 20} textAnchor="end"   fontSize={10} fill="#9ca3af">{MAX}</text>
      </svg>
      <figcaption className="text-xs text-center text-[#6e6e73] mt-2">
        11+ SAS scale (GL Assessment · mean 100 · SD 15) · Key thresholds: 111 most areas · 121 Buckinghamshire · 130+ super-selective
      </figcaption>
    </figure>
  )
}

export default function ElevenPlusSasCheckerPage() {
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
          <span className="text-[#1d1d1f]">11+ SAS Checker</span>
        </nav>

        {/* Hero */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-white text-[#4F46E5] rounded-full px-4 py-1.5 text-sm font-medium mb-5 border border-[#d2d2d7]">
            Bucks · Sutton · Kent · Herts · Essex · UK
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#1d1d1f] mb-4 leading-tight">
            11+ SAS Score Checker
          </h1>
          <p className="text-lg text-[#6e6e73] leading-relaxed max-w-2xl mb-5">
            Enter your child&apos;s <strong className="text-[#1d1d1f]">11+ SAS score</strong> to see their national
            percentile and whether it meets the indicative grammar school cut-off threshold in your region.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <AuthorByline />
            <span className="hidden sm:block text-[#d2d2d7]">|</span>
            <ReviewedByStamp />
          </div>
        </div>

        {/* Interactive tool */}
        <div className="mb-12">
          <ElevenPlusSasChecker />
        </div>

        {/* SAS bands visual chart */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#1d1d1f] mb-2">SAS score bands at a glance</h2>
          <p className="text-sm text-[#6e6e73] mb-4">Where your child&rsquo;s score sits relative to grammar school thresholds</p>
          <SasBandsChart />
        </section>

        {/* SAS → Percentile table */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#1d1d1f] mb-4">11+ SAS to percentile chart</h2>
          <div className="bg-white rounded-2xl border border-[#d2d2d7] overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#f5f5f7]">
                <tr>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f]">SAS</th>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f]">Approx. percentile</th>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f] hidden sm:table-cell">Grammar school implication</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5f5f7]">
                {SAS_PERCENTILE_TABLE.map(({ sas, percentile, grammarOutcome }) => (
                  <tr key={sas} className={sas >= 121 ? 'bg-indigo-50/40' : sas >= 111 ? 'bg-blue-50/20' : 'hover:bg-[#f5f5f7]/50'}>
                    <td className="p-4 font-semibold text-[#1d1d1f] tabular-nums">{sas}</td>
                    <td className="p-4 text-[#6e6e73]">{percentile}</td>
                    <td className="p-4 text-[#6e6e73] hidden sm:table-cell">{grammarOutcome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Regional cut-offs table */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#1d1d1f] mb-2">Grammar school cut-off scores by region 2026</h2>
          <p className="text-sm text-[#6e6e73] mb-4 leading-relaxed">
            Cut-off scores below are indicative — schools do not publish official floor scores.
            Thresholds can shift by 2–5 points year-on-year. Always check the school&apos;s admissions policy directly.
          </p>
          <div className="bg-white rounded-2xl border border-[#d2d2d7] overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#f5f5f7]">
                <tr>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f]">Region</th>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f]">Schools</th>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f]">Cut-off</th>
                  <th className="text-left p-4 font-semibold text-[#1d1d1f] hidden md:table-cell">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5f5f7]">
                {REGIONAL_CUTOFFS.map(({ id, region, schools, cutOff, note }) => (
                  <tr key={id} className="hover:bg-[#f5f5f7]/50">
                    <td className="p-4 font-semibold text-[#1d1d1f]">{region}</td>
                    <td className="p-4 text-[#6e6e73]">{schools}</td>
                    <td className="p-4 font-bold text-[#4F46E5] tabular-nums">{cutOff}</td>
                    <td className="p-4 text-[#6e6e73] hidden md:table-cell">{note}</td>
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
              { href: '/11-plus', title: '11+ Preparation Hub', desc: 'Complete guide to grammar school entry' },
              { href: '/11-plus/sas-scores', title: '11+ SAS Scores Explained', desc: 'What SAS means, common cut-offs, percentile tables' },
              { href: '/11-plus/gl-vs-cem', title: 'GL vs CEM 11+ Comparison', desc: 'Which test format does your area use?' },
              { href: '/11-plus/verbal-reasoning', title: '11+ Verbal Reasoning Guide', desc: 'What\'s tested and how to prepare' },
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
