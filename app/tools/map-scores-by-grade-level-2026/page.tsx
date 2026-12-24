import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import CtaLink from '@/components/ui/CtaLink'
import { AuthorByline } from '@/components/blog/Author'
import { MapNormsBySeason } from '@/components/tools/MapNormsTables'
import { MAP_NORMS, gradeLabel, mathRit, readingRit, ritAt, type MapSubject } from '@/lib/nwea-rit-data'

const URL = 'https://eduentry.com/tools/map-scores-by-grade-level-2026'

export const metadata: Metadata = {
  title: { absolute: 'MAP Scores by Grade Level 2026: Fall, Winter & Spring' },
  description:
    `Average MAP scores for K–12 in Math, Reading and Language. Fall Math: Grade 3 = ${mathRit(3, 50)}, Grade 5 = ${mathRit(5, 50)}, Grade 8 = ${mathRit(8, 50)}. NWEA 2025 norms, every season.`,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: 'MAP Scores by Grade Level 2026: Fall, Winter & Spring',
    description: 'NWEA MAP RIT tables for K–12 Math, Reading and Language, with the average, 75th, 90th and 95th percentile for every grade and season.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MAP Scores by Grade Level 2026: Fall, Winter & Spring',
    description: 'NWEA MAP RIT tables for K–12 Math, Reading and Language, for every season.',
    images: ['/opengraph-image'],
  },
}

const averages = (rit: typeof mathRit) => [3, 4, 5, 6, 7, 8].map((g) => `Grade ${g} = ${rit(g, 50)}`).join(', ')

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What are average MAP scores by grade level in 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `National averages for fall Math (NWEA 2025 norms): ${averages(mathRit)}. Reading: ${averages(readingRit)}.`,
      },
    },
    {
      '@type': 'Question',
      name: 'What is a good MAP score for each grade in 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `The 75th percentile is strong, and the 90th to 95th percentile is where many gifted programs screen. In fall of Grade 3 Math, the 75th percentile is ${mathRit(3, 75)}, the 90th is ${mathRit(3, 90)} and the 95th is ${mathRit(3, 95)}. In Grade 5 Math they are ${mathRit(5, 75)}, ${mathRit(5, 90)} and ${mathRit(5, 95)}.`,
      },
    },
    {
      '@type': 'Question',
      name: 'Which NWEA norms apply to 2026 MAP scores?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The 2025 norms. NWEA published new national norms in 2025, based on tests taken by 13.8 million students, and they replace the 2020 norms. Older charts that cite the 2020 norms show different percentiles for the same score.',
      },
    },
  ],
}

const chartRows = (subject: MapSubject) =>
  MAP_NORMS[subject].map(({ grade }) => ({
    grade: gradeLabel(grade),
    p25: ritAt(subject, grade, 25),
    p50: ritAt(subject, grade, 50),
    p75: ritAt(subject, grade, 75),
    p90: ritAt(subject, grade, 90),
    p95: ritAt(subject, grade, 95),
  }))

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
        NWEA MAP {subject} RIT percentile bands by grade · Fall 2026 · Numbers show 50th percentile (national average) · Source: NWEA 2025 norms
      </figcaption>
    </figure>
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
          MAP Scores by Grade Level 2026
        </h1>
        <p className="text-gray-500 text-sm mb-3">
          NWEA 2025 national norms · Fall, winter and spring · Kindergarten to Grade 12
        </p>
        <div className="mb-6">
          <AuthorByline />
        </div>

        <div className="mb-8 border-l-4 border-indigo-400 bg-indigo-50 rounded-r-xl px-5 py-4">
          <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1">Quick reference</p>
          <p className="text-sm text-gray-700 leading-relaxed">
            The 50th percentile column is the <strong>national average</strong> for the grade. The 90th and 95th
            percentile columns are where many US districts begin gifted screening. Use the table for the season
            your child was tested in. To convert one score, use the{' '}
            <Link href="/tools/map-percentile-calculator" className="text-indigo-600 hover:underline font-medium">MAP percentile calculator</Link>.
          </p>
        </div>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">MAP Math scores by grade level</h2>
          <p className="text-sm text-gray-500 mb-4">Kindergarten to Grade 12. The chart shows fall; the tables cover all three seasons.</p>
          <MapRITChart rows={chartRows('math')} subject="Math" />
          <MapNormsBySeason subject="math" />
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">MAP Reading scores by grade level</h2>
          <p className="text-sm text-gray-500 mb-4">Kindergarten to Grade 12. The chart shows fall; the tables cover all three seasons.</p>
          <MapRITChart rows={chartRows('reading')} subject="Reading" />
          <MapNormsBySeason subject="reading" />
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">MAP Language Usage scores by grade level</h2>
          <p className="text-sm text-gray-500 mb-4">Grade 2 to Grade 11. The chart shows fall; the tables cover all three seasons.</p>
          <MapRITChart rows={chartRows('language')} subject="Language Usage" />
          <MapNormsBySeason subject="language" />
        </section>

        {/* Assessment CTA */}
        <div className="rounded-2xl bg-indigo-600 p-6 flex flex-col sm:flex-row items-center gap-4 justify-between mb-10">
          <div>
            <p className="text-white font-bold text-lg mb-1">MAP shows where your child stands — this shows why</p>
            <p className="text-indigo-200 text-sm leading-relaxed">
              Adaptive assessment across English, Maths, Verbal & Non-Verbal Reasoning. Free, no account needed, first score in ~10 min.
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
              Each row shows the RIT score at five percentiles. Students are expected to grow through the year,
              so the average rises each season: a score that is average in fall is below average by spring.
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
                desc: 'Enter a RIT score, grade and season to see the exact national percentile.',
              },
              {
                href: '/blog/nwea-map-percentile-chart-2026',
                title: 'NWEA MAP Percentile Chart 2026',
                desc: 'What each percentile band means, what counts as a good score, and what to do next.',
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
