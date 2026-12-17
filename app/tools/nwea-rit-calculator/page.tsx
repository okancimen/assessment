import { AuthorByline } from '@/components/blog/Author'
import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import NweaRitCalculator from '@/components/tools/NweaRitCalculator'

const URL = 'https://eduentry.com/tools/nwea-rit-calculator'

export const metadata: Metadata = {
  title: "NWEA MAP RIT Score Calculator 2026 — Is My Child's Score Good by Grade?",
  description:
    "Free NWEA MAP RIT calculator: enter your child's grade and Fall Math RIT score to see the percentile band (50th–99th) and whether it's above or below the national average. Based on NWEA norms.",
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: "NWEA MAP RIT Score Calculator — Is My Child's Score Good?",
    description: "Enter grade + Fall Math RIT to see the percentile band and whether it's above or below the national average.",
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "NWEA MAP RIT Score Calculator — Is My Child's Score Good?",
    description: "Enter grade + Fall Math RIT to see the percentile band and whether it's above or below the national average.",
    images: ['/opengraph-image'],
  },
}

const FAQ = [
  {
    q: 'What is a good NWEA MAP RIT score by grade?',
    a: 'A RIT at the 50th percentile is the national average for the grade (for example, about 188 in Grade 3 Fall Math, rising to about 218 by Grade 8). Scores at the 90th percentile and above are considered well above average, and the 95th–99th percentile range is where many gifted programmes screen.',
  },
  {
    q: 'What does a RIT score actually mean?',
    a: 'RIT (Rasch Unit) is a stable, equal-interval scale spanning the whole K–12 curriculum, so the same RIT score means the same level of knowledge regardless of grade. That lets you track growth year over year, not just rank within a grade.',
  },
  {
    q: 'Is my child gifted if they score in the 95th percentile?',
    a: 'A single MAP score is a screen, not a diagnosis. Many gifted programmes look for the 95th–99th percentile, but criteria vary by district and most combine MAP with a cognitive test (CogAT, NNAT) and teacher input.',
  },
  {
    q: 'How accurate are these numbers?',
    a: 'The benchmarks are approximate, based on NWEA national norms for Fall MAP Growth Mathematics. Exact percentiles vary by test term (Fall/Winter/Spring) and subject. For official figures, consult the NWEA 2020 Norms Study.',
  },
]

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: 'NWEA MAP RIT Calculator', item: URL },
  ],
}

const WEB_APP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'NWEA MAP RIT Score Calculator',
  description: 'Free calculator to see which percentile band a Fall MAP Growth Math RIT score falls in for any grade, and whether it meets gifted-programme screening thresholds. Based on NWEA national norms.',
  url: URL,
  applicationCategory: 'EducationApplication',
  operatingSystem: 'Any',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  featureList: 'RIT to percentile conversion, gifted screening threshold, national average comparison, Grades 3–8',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
}

const MATH_NORMS_G3_G8 = [
  { grade: 'Grade 3', p25: 180, p50: 188, p75: 199, p90: 208, p95: 213 },
  { grade: 'Grade 4', p25: 190, p50: 197, p75: 208, p90: 217, p95: 222 },
  { grade: 'Grade 5', p25: 197, p50: 205, p75: 216, p90: 225, p95: 230 },
  { grade: 'Grade 6', p25: 203, p50: 211, p75: 222, p90: 231, p95: 236 },
  { grade: 'Grade 7', p25: 207, p50: 215, p75: 226, p90: 235, p95: 240 },
  { grade: 'Grade 8', p25: 211, p50: 218, p75: 229, p90: 238, p95: 243 },
]

function MapRITChart({ rows }: { rows: typeof MATH_NORMS_G3_G8 }) {
  const minScore = Math.floor(Math.min(...rows.map(r => r.p25)) / 10) * 10 - 5
  const maxScore = Math.ceil(Math.max(...rows.map(r => r.p95)) / 10) * 10 + 5

  const W = 640, LEFT = 46, RIGHT = 10, TOP = 16, BOTTOM = 28
  const ROW_H = 30, CHART_W = W - LEFT - RIGHT
  const H = TOP + rows.length * ROW_H + BOTTOM

  const toX = (v: number) => LEFT + ((v - minScore) / (maxScore - minScore)) * CHART_W
  const ticks: number[] = []
  for (let v = Math.ceil((minScore + 1) / 20) * 20; v <= maxScore; v += 20) ticks.push(v)

  const shortGrade = (g: string) => g.replace('Grade ', 'G')

  const ariaDesc = rows.map(r => `${r.grade}: avg ${r.p50}, 75th pct ${r.p75}, 90th pct ${r.p90}`).join('; ')

  return (
    <figure className="rounded-2xl border border-[#d2d2d7] bg-white p-4">
      <svg viewBox={`0 0 ${W} ${H}`} role="img"
        aria-label={`NWEA MAP Math RIT score percentile chart by grade, Fall 2026. ${ariaDesc}.`}
        className="w-full"
      >
        <title>NWEA MAP Math RIT Scores by Grade — Percentile Bands Fall 2026</title>
        {ticks.map(v => (
          <line key={v} x1={toX(v)} y1={TOP} x2={toX(v)} y2={TOP + rows.length * ROW_H} stroke="#f3f4f6" strokeWidth={1} />
        ))}
        {rows.map((r, i) => {
          const y = TOP + i * ROW_H
          const barH = 18, barY = y + (ROW_H - barH) / 2
          const p50x = toX(r.p50), p75x = toX(r.p75), indigoW = p75x - p50x
          return (
            <g key={r.grade}>
              {i % 2 === 1 && <rect x={LEFT} y={y} width={CHART_W} height={ROW_H} fill="#f9fafb" />}
              <text x={LEFT - 6} y={y + ROW_H / 2 + 4} textAnchor="end" fontSize={12} fill="#374151" fontWeight="500">
                {shortGrade(r.grade)}
              </text>
              <rect x={toX(r.p25)} y={barY} width={p50x - toX(r.p25)} height={barH} fill="#bfdbfe" rx={3} />
              <rect x={p50x} y={barY} width={p75x - p50x} height={barH} fill="#818cf8" rx={3} />
              <rect x={p75x} y={barY} width={toX(r.p90) - p75x} height={barH} fill="#7c3aed" rx={3} />
              <rect x={toX(r.p90)} y={barY} width={toX(r.p95) - toX(r.p90)} height={barH} fill="#059669" rx={3} />
              {indigoW >= 22 && (
                <text x={p50x + indigoW / 2} y={barY + barH / 2 + 4} textAnchor="middle" fontSize={10} fill="white" fontWeight="700">
                  {r.p50}
                </text>
              )}
            </g>
          )
        })}
        {ticks.map(v => (
          <text key={v} x={toX(v)} y={H - 10} textAnchor="middle" fontSize={10} fill="#9ca3af">{v}</text>
        ))}
      </svg>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2 text-xs text-[#6e6e73]">
        <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded-sm bg-blue-200" />25th–50th (below avg)</span>
        <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded-sm bg-indigo-400" />50th–75th (avg → above avg)</span>
        <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded-sm bg-purple-700" />75th–90th (above avg)</span>
        <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded-sm bg-emerald-600" />90th–95th (gifted range)</span>
      </div>
      <figcaption className="text-xs text-center text-[#6e6e73] mt-2">
        Fall Math RIT percentile bands · Grades 3–8 · Numbers show national average (50th percentile) · Source: NWEA 2020 norms
      </figcaption>
    </figure>
  )
}

export default function NweaRitCalculatorPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f7] flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEB_APP_SCHEMA) }} />
      <PublicNav />

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
        <header>
          <h1 className="text-3xl font-bold text-[#1d1d1f] tracking-tight">NWEA MAP RIT Score Calculator</h1>
          <p className="text-[#6e6e73] mt-2 leading-relaxed">
            Enter your child&rsquo;s grade and Fall Math RIT score to see which percentile band it falls in and
            whether it&rsquo;s above or below the national average for the grade.
          </p>
          <div className="mt-3">
            <AuthorByline />
          </div>
        </header>

        <NweaRitCalculator />

        {/* Grade benchmark chart */}
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#1d1d1f]">Fall Math RIT benchmarks by grade</h2>
          <p className="text-sm text-[#6e6e73]">National averages and percentile bands — NWEA 2020 norms</p>
          <MapRITChart rows={MATH_NORMS_G3_G8} />
        </section>

        {/* Explainer */}
        <section className="bg-white rounded-3xl border border-[#d2d2d7] p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#1d1d1f]">How to read a RIT score</h2>
          <p className="text-sm text-[#3d3d3f] leading-relaxed">
            A RIT score is a position on a continuous, equal-interval scale — not a percentage correct. The
            national average sits at the 50th percentile for each grade; the 75th–90th range is above average,
            and 95th–99th is where gifted screening typically begins. Because the scale is stable across grades,
            the most useful signal is often <strong>growth</strong> over time rather than a single number.
          </p>
          <p className="text-sm text-[#3d3d3f] leading-relaxed">
            For the full breakdown by grade and percentile, read{' '}
            <Link href="/blog/nwea-map-scores-explained" className="text-[#4F46E5] hover:underline font-medium">
              NWEA MAP Scores Explained
            </Link>.
          </p>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-3xl border border-[#d2d2d7] p-6 space-y-5">
          <h2 className="text-lg font-bold text-[#1d1d1f]">Frequently asked questions</h2>
          {FAQ.map(({ q, a }) => (
            <div key={q}>
              <h3 className="text-sm font-semibold text-[#1d1d1f] mb-1">{q}</h3>
              <p className="text-sm text-[#6e6e73] leading-relaxed">{a}</p>
            </div>
          ))}
        </section>

        {/* Related guides */}
        <section className="bg-white rounded-3xl border border-[#d2d2d7] p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#1d1d1f]">Related MAP and gifted-testing guides</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/blog/nwea-map-scores-explained', label: 'NWEA MAP RIT Scores by Grade — 2026 Charts', tag: 'Scores' },
              { href: '/blog/cogat-scores-explained', label: 'CogAT Scores Explained: SAS, Percentile & Stanine', tag: 'CogAT' },
              { href: '/tools/map-percentile-calculator', label: 'MAP Percentile Calculator — Math & Reading', tag: 'Tool' },
              { href: '/blog/gifted-program-testing-guide', label: 'Gifted Program Testing: Complete Parent Guide', tag: 'Guide' },
            ].map(({ href, label, tag }) => (
              <Link key={href} href={href} className="flex flex-col gap-1 rounded-2xl border border-[#d2d2d7] p-4 hover:border-[#4F46E5] transition-colors">
                <span className="text-xs font-semibold text-[#4F46E5]">{tag}</span>
                <span className="text-sm font-medium text-[#1d1d1f] leading-snug">{label}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#eef2ff] rounded-3xl border border-[#c7d2fe] p-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <h2 className="text-base font-bold text-[#1d1d1f]">See how your child compares internationally</h2>
            <p className="text-sm text-[#6e6e73] mt-1">
              A free adaptive benchmark across English, Maths, Verbal &amp; Non-Verbal Reasoning — standardised
              score and percentile in about 45 minutes. No account needed.
            </p>
          </div>
          <Link href="/academic-assessment" className="shrink-0 bg-[#4F46E5] hover:bg-indigo-700 text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors text-center">
            Start free assessment →
          </Link>
        </section>
      </main>
      <PublicFooter />
    </div>
  )
}
