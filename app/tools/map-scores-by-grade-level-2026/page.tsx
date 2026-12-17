import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import CtaLink from '@/components/ui/CtaLink'
import { AuthorByline } from '@/components/blog/Author'

const URL = 'https://eduentry.com/tools/map-scores-by-grade-level-2026'

export const metadata: Metadata = {
  title: 'MAP Scores by Grade Level 2026 — NWEA RIT Norms Table (Math & Reading)',
  description:
    'Free 2026 NWEA MAP scores by grade: Grade 3 Math avg = 188 RIT, Grade 5 = 205, Grade 8 = 218. Complete K–10 norm tables for Math, Reading & Language — with 25th, 50th, 75th, 90th, and 95th percentile cut-offs.',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: 'MAP Scores by Grade Level 2026 — NWEA RIT Norms Table',
    description: 'Complete 2026 NWEA MAP RIT norm tables for K–10 Math, Reading & Language. Instantly see the national average, 75th, 90th, and gifted-range cut-offs for every grade.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MAP Scores by Grade Level 2026 — NWEA RIT Norms Table',
    description: 'Complete 2026 NWEA MAP RIT norm tables for K–10 Math, Reading & Language.',
    images: ['/opengraph-image'],
  },
}

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What are average MAP scores by grade level in 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Fall 2026 MAP Math averages (50th percentile, NWEA 2020 norms): Grade 3 = 188, Grade 4 = 197, Grade 5 = 205, Grade 6 = 211, Grade 7 = 215, Grade 8 = 218. Reading averages: Grade 3 = 177, Grade 4 = 185, Grade 5 = 191, Grade 6 = 197, Grade 7 = 201, Grade 8 = 204. These are the current benchmark norms — NWEA has not published updated norms since 2020.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a good MAP score for each grade in 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A score at the 75th percentile is above average; 90th percentile is strong; 95th–99th percentile is gifted-screening range. Grade 5 Math 75th %ile = 216 RIT, 90th %ile = 225, 95th %ile = 230. Grade 3 Math 75th %ile = 199, 90th %ile = 208, 95th %ile = 213.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are the 2026 NWEA MAP norms different from 2025?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. NWEA published its most recent national norming study in 2020. Those norms apply to both the 2025–26 and 2026–27 school years. When you see references to "2026 MAP scores," they still use the 2020 NWEA norm tables.',
      },
    },
  ],
}

const MATH_NORMS = [
  { grade: 'Kindergarten', p25: 137, p50: 144, p75: 154, p90: 162, p95: 168 },
  { grade: 'Grade 1',      p25: 155, p50: 163, p75: 173, p90: 181, p95: 186 },
  { grade: 'Grade 2',      p25: 170, p50: 178, p75: 188, p90: 196, p95: 201 },
  { grade: 'Grade 3',      p25: 180, p50: 188, p75: 199, p90: 208, p95: 213 },
  { grade: 'Grade 4',      p25: 190, p50: 197, p75: 208, p90: 217, p95: 222 },
  { grade: 'Grade 5',      p25: 197, p50: 205, p75: 216, p90: 225, p95: 230 },
  { grade: 'Grade 6',      p25: 203, p50: 211, p75: 222, p90: 231, p95: 236 },
  { grade: 'Grade 7',      p25: 207, p50: 215, p75: 226, p90: 235, p95: 240 },
  { grade: 'Grade 8',      p25: 211, p50: 218, p75: 229, p90: 238, p95: 243 },
  { grade: 'Grade 9',      p25: 212, p50: 220, p75: 231, p90: 240, p95: 245 },
  { grade: 'Grade 10',     p25: 213, p50: 221, p75: 232, p90: 241, p95: 246 },
]

const READING_NORMS = [
  { grade: 'Kindergarten', p25: 131, p50: 139, p75: 150, p90: 160, p95: 165 },
  { grade: 'Grade 1',      p25: 149, p50: 158, p75: 170, p90: 180, p95: 185 },
  { grade: 'Grade 2',      p25: 160, p50: 169, p75: 181, p90: 192, p95: 197 },
  { grade: 'Grade 3',      p25: 167, p50: 177, p75: 191, p90: 202, p95: 207 },
  { grade: 'Grade 4',      p25: 175, p50: 185, p75: 199, p90: 210, p95: 215 },
  { grade: 'Grade 5',      p25: 181, p50: 191, p75: 206, p90: 217, p95: 222 },
  { grade: 'Grade 6',      p25: 186, p50: 197, p75: 212, p90: 223, p95: 228 },
  { grade: 'Grade 7',      p25: 190, p50: 201, p75: 217, p90: 228, p95: 233 },
  { grade: 'Grade 8',      p25: 193, p50: 204, p75: 220, p90: 232, p95: 237 },
  { grade: 'Grade 9',      p25: 195, p50: 207, p75: 222, p90: 234, p95: 239 },
  { grade: 'Grade 10',     p25: 196, p50: 210, p75: 225, p90: 236, p95: 241 },
]

const LANGUAGE_NORMS = [
  { grade: 'Grade 2',  p25: 162, p50: 171, p75: 182, p90: 192, p95: 197 },
  { grade: 'Grade 3',  p25: 170, p50: 179, p75: 191, p90: 196, p95: 202 },
  { grade: 'Grade 4',  p25: 178, p50: 187, p75: 199, p90: 205, p95: 211 },
  { grade: 'Grade 5',  p25: 183, p50: 193, p75: 205, p90: 210, p95: 216 },
  { grade: 'Grade 6',  p25: 188, p50: 198, p75: 210, p90: 216, p95: 222 },
  { grade: 'Grade 7',  p25: 191, p50: 201, p75: 214, p90: 220, p95: 226 },
  { grade: 'Grade 8',  p25: 194, p50: 204, p75: 217, p90: 221, p95: 227 },
  { grade: 'Grade 9',  p25: 196, p50: 207, p75: 220, p90: 225, p95: 231 },
  { grade: 'Grade 10', p25: 198, p50: 209, p75: 221, p90: 228, p95: 234 },
]

function MapRITChart({ rows, subject }: {
  rows: { grade: string; p25: number; p50: number; p75: number; p90: number; p95: number }[]
  subject: string
}) {
  const minScore = Math.floor(Math.min(...rows.map(r => r.p25)) / 10) * 10 - 5
  const maxScore = Math.ceil(Math.max(...rows.map(r => r.p95)) / 10) * 10 + 5

  const W = 640
  const LEFT = 46
  const RIGHT = 10
  const TOP = 16
  const BOTTOM = 28
  const ROW_H = 28
  const CHART_W = W - LEFT - RIGHT
  const CHART_H = rows.length * ROW_H
  const H = TOP + CHART_H + BOTTOM

  const toX = (v: number) => LEFT + ((v - minScore) / (maxScore - minScore)) * CHART_W

  const ticks: number[] = []
  for (let v = Math.ceil((minScore + 1) / 20) * 20; v <= maxScore; v += 20) ticks.push(v)

  const shortGrade = (g: string) => g === 'Kindergarten' ? 'K' : g.replace('Grade ', '')

  const ariaDesc = rows
    .map(r => `${r.grade}: avg ${r.p50}, 75th percentile ${r.p75}, 90th percentile ${r.p90}`)
    .join('; ')

  return (
    <figure className="my-5 rounded-xl border border-gray-100 bg-white p-3 sm:p-4">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`NWEA MAP ${subject} RIT score percentile chart by grade level, Fall 2026. ${ariaDesc}.`}
        className="w-full"
      >
        <title>{`NWEA MAP ${subject} RIT Scores by Grade Level 2026 — Percentile Ranges`}</title>

        {/* Grid lines */}
        {ticks.map(v => (
          <line key={v} x1={toX(v)} y1={TOP} x2={toX(v)} y2={TOP + CHART_H} stroke="#f3f4f6" strokeWidth={1} />
        ))}

        {rows.map((r, i) => {
          const y = TOP + i * ROW_H
          const barH = 16
          const barY = y + (ROW_H - barH) / 2
          const p25x = toX(r.p25)
          const p50x = toX(r.p50)
          const p75x = toX(r.p75)
          const p90x = toX(r.p90)
          const p95x = toX(r.p95)
          const indigoW = p75x - p50x

          return (
            <g key={r.grade}>
              {i % 2 === 1 && (
                <rect x={LEFT} y={y} width={CHART_W} height={ROW_H} fill="#f9fafb" />
              )}
              <text x={LEFT - 6} y={y + ROW_H / 2 + 4} textAnchor="end" fontSize={12} fill="#374151" fontWeight="500">
                {shortGrade(r.grade)}
              </text>
              {/* 25th–50th: below average */}
              <rect x={p25x} y={barY} width={p50x - p25x} height={barH} fill="#bfdbfe" rx={3} />
              {/* 50th–75th: average to above average */}
              <rect x={p50x} y={barY} width={p75x - p50x} height={barH} fill="#818cf8" rx={3} />
              {/* 75th–90th: above average */}
              <rect x={p75x} y={barY} width={p90x - p75x} height={barH} fill="#7c3aed" rx={3} />
              {/* 90th–95th: gifted screening range */}
              <rect x={p90x} y={barY} width={p95x - p90x} height={barH} fill="#059669" rx={3} />
              {/* National average label — white text centered in indigo segment */}
              {indigoW >= 22 && (
                <text
                  x={p50x + indigoW / 2} y={barY + barH / 2 + 4}
                  textAnchor="middle" fontSize={10} fill="white" fontWeight="700"
                >
                  {r.p50}
                </text>
              )}
            </g>
          )
        })}

        {/* X-axis labels */}
        {ticks.map(v => (
          <text key={v} x={toX(v)} y={H - 10} textAnchor="middle" fontSize={10} fill="#9ca3af">{v}</text>
        ))}
      </svg>

      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2 text-xs text-gray-500">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-blue-200" />
          25th–50th (below avg)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-indigo-400" />
          50th–75th (avg → above avg)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-purple-700" />
          75th–90th (above avg)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-emerald-600" />
          90th–95th (gifted range)
        </span>
      </div>

      <figcaption className="text-xs text-center text-gray-400 mt-2">
        NWEA MAP {subject} RIT percentile bands by grade · Fall 2026 · Numbers show 50th percentile (national average) · Source: NWEA 2020 norms
      </figcaption>
    </figure>
  )
}

function NormsTable({ rows }: { rows: typeof MATH_NORMS }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-100 mb-2">
      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="text-left p-3 font-semibold text-gray-700">Grade (fall)</th>
            <th className="text-center p-3 font-semibold text-gray-500">25th</th>
            <th className="text-center p-3 font-semibold text-gray-800">50th avg</th>
            <th className="text-center p-3 font-semibold text-indigo-700">75th</th>
            <th className="text-center p-3 font-semibold text-purple-700">90th</th>
            <th className="text-center p-3 font-semibold text-emerald-700">95th</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {rows.map((r) => (
            <tr key={r.grade} className="hover:bg-gray-50/50">
              <td className="p-3 font-semibold text-gray-900">{r.grade}</td>
              <td className="p-3 text-center text-gray-500">{r.p25}</td>
              <td className="p-3 text-center font-bold text-gray-900">{r.p50}</td>
              <td className="p-3 text-center text-indigo-600 font-medium">{r.p75}</td>
              <td className="p-3 text-center text-purple-600 font-medium">{r.p90}</td>
              <td className="p-3 text-center text-emerald-600 font-medium">{r.p95}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function MapGradeLevelPage() {
  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <PublicNav />

      <main className="max-w-3xl mx-auto px-6 py-16">
        <nav className="text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-gray-600">Home</Link>
          <span className="mx-2">›</span>
          <Link href="/tools/map-percentile-calculator" className="hover:text-gray-600">MAP Calculator</Link>
          <span className="mx-2">›</span>
          <span className="text-gray-700">Scores by Grade Level 2026</span>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
          MAP Scores by Grade Level 2026 — NWEA RIT Norms Table
        </h1>
        <p className="text-gray-500 text-sm mb-3">
          Based on NWEA 2020 national norms (the current benchmark for 2025–26 and 2026–27) · Fall testing window
        </p>
        <div className="mb-6">
          <AuthorByline />
        </div>

        <div className="mb-8 border-l-4 border-indigo-400 bg-indigo-50 rounded-r-xl px-5 py-4">
          <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1">Quick reference</p>
          <p className="text-sm text-gray-700 leading-relaxed">
            The 50th percentile column is the <strong>national average</strong> for the grade. The 90th and 95th
            percentile columns are where most US districts begin gifted screening. NWEA has not published new
            national norms since 2020 — these figures apply to both 2025–26 and 2026–27.
          </p>
        </div>

        {/* Math table */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">MAP Math RIT Scores by Grade Level (Fall 2026)</h2>
          <p className="text-sm text-gray-500 mb-4">
            Mathematics — Kindergarten through Grade 10 · Fall test window · NWEA 2020 norms
          </p>
          <MapRITChart rows={MATH_NORMS} subject="Math" />
          <NormsTable rows={MATH_NORMS} />
          <p className="text-xs text-gray-400 mt-1">Source: NWEA 2020 MAP Growth Norms for Student and School Achievement Status and Growth.</p>
        </section>

        {/* Reading table */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">MAP Reading RIT Scores by Grade Level (Fall 2026)</h2>
          <p className="text-sm text-gray-500 mb-4">
            Reading / ELA — Kindergarten through Grade 10 · Fall test window · NWEA 2020 norms
          </p>
          <MapRITChart rows={READING_NORMS} subject="Reading" />
          <NormsTable rows={READING_NORMS} />
          <p className="text-xs text-gray-400 mt-1">Source: NWEA 2020 MAP Growth Norms for Student and School Achievement Status and Growth.</p>
        </section>

        {/* Language Usage table */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">MAP Language Usage RIT Scores by Grade Level (Fall 2026)</h2>
          <p className="text-sm text-gray-500 mb-4">
            Language Usage — Grade 2 through Grade 10 · Fall test window · NWEA 2020 norms
          </p>
          <MapRITChart rows={LANGUAGE_NORMS} subject="Language Usage" />
          <NormsTable rows={LANGUAGE_NORMS} />
          <p className="text-xs text-gray-400 mt-1">Source: NWEA 2020 MAP Growth Norms for Student and School Achievement Status and Growth.</p>
        </section>

        {/* Assessment CTA */}
        <div className="rounded-2xl bg-indigo-600 p-6 flex flex-col sm:flex-row items-center gap-4 justify-between mb-10">
          <div>
            <p className="text-white font-bold text-lg mb-1">MAP shows where your child stands — this shows why</p>
            <p className="text-indigo-200 text-sm leading-relaxed">
              Adaptive assessment across English, Maths, Verbal & Non-Verbal Reasoning. Free, no account needed, results in ~10 min.
            </p>
          </div>
          <CtaLink
            href="/academic-assessment"
            label="map_grade_table_cta"
            className="shrink-0 bg-white text-indigo-600 font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-colors text-sm whitespace-nowrap"
          >
            Start free assessment →
          </CtaLink>
        </div>

        {/* How to use the table */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to Read These Tables</h2>
          <div className="space-y-4 text-gray-700 leading-relaxed text-sm">
            <p>
              Each row shows the RIT score at four percentile benchmarks for <strong>fall testing</strong>.
              If your child was tested in winter or spring, their percentile will be slightly lower than
              the fall norms shown here — students are expected to grow through the year, so the same RIT
              is worth more in fall than in spring.
            </p>
            <p>
              <strong>50th percentile = national average.</strong> A score at or near the 50th percentile
              means your child is performing exactly where the typical US student performs for their grade.
              This is completely normal and healthy.
            </p>
            <p>
              <strong>75th percentile = above average.</strong> About 25% of students score at or above this
              level. Many schools consider this a strong result without triggering gifted referrals.
            </p>
            <p>
              <strong>90th–95th percentile = gifted screening range.</strong> Most US districts that use MAP
              Growth for gifted identification set their initial screen at the 90th or 95th percentile.
              This varies by district — some use the 95th, some use a combined MAP + cognitive test criterion.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {FAQ_SCHEMA.mainEntity.map((item) => (
              <div key={item.name}>
                <h3 className="font-semibold text-gray-900 mb-2">{item.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related tools */}
        <section className="border border-gray-100 rounded-2xl p-6 bg-gray-50/50">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Related tools</p>
          <div className="space-y-4">
            {[
              {
                href: '/tools/map-percentile-calculator',
                title: 'NWEA MAP Percentile Calculator',
                desc: 'Enter your child\'s grade, subject and RIT score to instantly see the exact percentile band.',
              },
              {
                href: '/tools/nwea-rit-calculator',
                title: 'NWEA MAP RIT Score Calculator',
                desc: 'Math-focused: enter grade and RIT to see the percentile band and gifted-screening context.',
              },
              {
                href: '/blog/nwea-map-scores-explained',
                title: 'NWEA MAP Scores Explained',
                desc: 'Full guide: what RIT scores mean, grade-by-grade context, and what to do with the results.',
              },
            ].map((link) => (
              <Link key={link.href} href={link.href} className="flex items-start gap-3 group">
                <svg className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
                <div>
                  <div className="text-sm font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">{link.title}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{link.desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  )
}
