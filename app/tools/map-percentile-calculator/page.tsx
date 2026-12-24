import { AuthorByline } from '@/components/blog/Author'
import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import MapPercentileCalculator from '@/components/tools/MapPercentileCalculator'
import MapScoreByGrade from '@/components/tools/MapScoreByGrade'
import { MapNormsSource, MapScoreTable } from '@/components/tools/MapNormsTables'
import { mathRit, ordinal, percentileOf, readingRit } from '@/lib/nwea-rit-data'

const URL = 'https://eduentry.com/tools/map-percentile-calculator'

export const metadata: Metadata = {
  title: { absolute: 'NWEA MAP Percentile Calculator 2026: Any Grade or Season' },
  description:
    'Enter a MAP RIT score, grade and season to get the exact national percentile. Math, Reading and Language, K–12, from the current NWEA 2025 norms.',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: 'NWEA MAP Percentile Calculator: Any Grade or Season',
    description: 'Enter a RIT score, grade and season to see the exact national percentile. NWEA 2025 norms, K–12.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NWEA MAP Percentile Calculator: Any Grade or Season',
    description: 'Enter a RIT score, grade and season to see the exact national percentile. NWEA 2025 norms, K–12.',
    images: ['/opengraph-image'],
  },
}

// Scores parents search for by number ("is 233 a good NWEA score")
const COMMON_SCORES = [218, 226, 227, 233, 237]
const scoreAnswer = (score: number) => {
  const pct = (subject: 'math' | 'reading', grade: number) => ordinal(percentileOf(subject, grade, score))
  return `It depends on the grade. On a fall test, a Math score of ${score} is at the ${pct('math', 4)} percentile in Grade 4, the ${pct('math', 6)} in Grade 6 and the ${pct('math', 8)} in Grade 8. In Reading, ${score} is at the ${pct('reading', 4)} percentile in Grade 4, the ${pct('reading', 6)} in Grade 6 and the ${pct('reading', 8)} in Grade 8. The 50th percentile is average and the 75th or above is strong.`
}
const SCORE_FAQ = COMMON_SCORES.map((score) => ({ q: `Is ${score} a good MAP score?`, a: scoreAnswer(score) }))

const GRADES_3_TO_8 = [3, 4, 5, 6, 7, 8]
const averages = (rit: typeof mathRit) => GRADES_3_TO_8.map((g) => `Grade ${g} = ${rit(g, 50)}`).join(', ')

const FAQ = [
  {
    q: 'What percentile is a good MAP score?',
    a: 'The 50th percentile is the national average. The 75th percentile and above is strong, and the 90th to 95th percentile is where many gifted and talented programs begin to screen. Anything between the 25th and 75th percentile is typical for the grade.',
  },
  {
    q: 'What is a good MAP Reading score by grade?',
    a: `National averages for fall Reading (NWEA 2025 norms): ${averages(readingRit)}. A score about 12 points above the average is at the 75th percentile, and about 22 points above is at the 90th.`,
  },
  {
    q: 'What is a good MAP Math score by grade?',
    a: `National averages for fall Math (NWEA 2025 norms): ${averages(mathRit)}. A score about 11 points above the average is at the 75th percentile, and about 21 points above is at the 90th.`,
  },
  {
    q: 'What MAP score is needed for gifted programs?',
    a: `Many US districts screen at the 90th or 95th percentile on MAP Growth. In fall of Grade 5, that is a Math score of ${mathRit(5, 90)} (90th) or ${mathRit(5, 95)} (95th). MAP is usually one input alongside a cognitive test such as CogAT or NNAT and teacher recommendations, so check your district's criteria.`,
  },
  {
    q: 'Is the fall MAP score different from winter or spring?',
    a: `Yes. Students are expected to grow during the year, so the average rises each season and the same score earns a lower percentile in spring than in fall. In Grade 5 Math the average is ${mathRit(5, 50)} in fall, ${mathRit(5, 50, 'winter')} in winter and ${mathRit(5, 50, 'spring')} in spring. Choose the season your child was tested in.`,
  },
]

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [...SCORE_FAQ, ...FAQ].map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: 'MAP Percentile Calculator', item: URL },
  ],
}

const WEB_APP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'NWEA MAP Percentile Calculator',
  description: 'Free tool that converts any NWEA MAP Growth RIT score to its national percentile by grade, subject and test season. Based on the NWEA 2025 norms.',
  url: URL,
  applicationCategory: 'EducationApplication',
  operatingSystem: 'Any',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  featureList: 'MAP percentile by grade, subject and season; percentile of one score in every grade; Math, Reading and Language Usage; fall, winter and spring; Grades K–12',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
}

const CHART_SCORES = Array.from({ length: 17 }, (_, i) => 170 + i * 5)
const CHART_GRADES = ['2', '3', '4', '5', '6', '7', '8', '9']

export default function MapPercentileCalculatorPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f7] flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEB_APP_SCHEMA) }} />
      <PublicNav />

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
        <header>
          <h1 className="text-3xl font-bold text-[#1d1d1f] tracking-tight">NWEA MAP Percentile Calculator</h1>
          <p className="text-[#6e6e73] mt-2 leading-relaxed">
            Enter your child&rsquo;s RIT score, grade and test season to see the national percentile,
            and whether it reaches the range used for gifted screening.
          </p>
          <div className="mt-3">
            <AuthorByline />
          </div>
        </header>

        <MapPercentileCalculator />

        <section className="bg-white rounded-3xl border border-[#d2d2d7] p-6 space-y-5">
          <h2 className="text-lg font-bold text-[#1d1d1f]">Is my child&rsquo;s MAP score good? Look up a score in every grade</h2>
          <p className="text-sm text-[#3d3d3f] leading-relaxed">
            The same score can be exceptional in Grade 3 and average in Grade 9. Type a score to see its
            percentile in each grade.
          </p>
          <MapScoreByGrade />
          {SCORE_FAQ.map(({ q, a }) => (
            <div key={q}>
              <h3 className="text-sm font-semibold text-[#1d1d1f] mb-1">{q}</h3>
              <p className="text-sm text-[#3d3d3f] leading-relaxed">{a}</p>
            </div>
          ))}
        </section>

        <section className="bg-white rounded-3xl border border-[#d2d2d7] p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#1d1d1f]">MAP score to percentile chart (fall)</h2>
          <p className="text-sm text-[#3d3d3f] leading-relaxed">
            Each cell is the national percentile of that score in that grade.
          </p>
          <MapScoreTable subject="math" scores={CHART_SCORES} grades={CHART_GRADES} />
          <MapScoreTable subject="reading" scores={CHART_SCORES} grades={CHART_GRADES} />
          <MapNormsSource className="text-xs text-[#6e6e73]" />
        </section>

        {/* How to read section */}
        <section className="bg-white rounded-3xl border border-[#d2d2d7] p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#1d1d1f]">How MAP percentiles work</h2>
          <p className="text-sm text-[#3d3d3f] leading-relaxed">
            A MAP Growth RIT score is compared to a national norm group of students in the same grade
            and testing term. The 50th percentile is the national midpoint — half of students score higher,
            half score lower. Percentile bands (75th, 90th, etc.) show where a score ranks within that
            comparison group.
          </p>
          <p className="text-sm text-[#3d3d3f] leading-relaxed">
            Because RIT is an <strong>equal-interval scale</strong>, the same RIT has the same meaning
            across grades. This makes it useful for tracking a single child&rsquo;s growth over time —
            a gain of 6 RIT points means the same thing in Grade 3 as it does in Grade 7.
          </p>
          <p className="text-sm text-[#3d3d3f] leading-relaxed">
            For every cut-off by grade, see the{' '}
            <Link href="/blog/nwea-map-percentile-chart-2026" className="text-[#4F46E5] hover:underline font-medium">
              NWEA MAP percentile chart
            </Link>{' '}
            or the{' '}
            <Link href="/tools/map-scores-by-grade-level-2026" className="text-[#4F46E5] hover:underline font-medium">
              MAP scores by grade level table
            </Link>. For prep strategies, read{' '}
            <Link href="/blog/nwea-map-test-prep" className="text-[#4F46E5] hover:underline font-medium">
              NWEA MAP Test Prep: What Actually Works
            </Link>{' '}
            and{' '}
            <Link href="/blog/nwea-map-scores-explained" className="text-[#4F46E5] hover:underline font-medium">
              NWEA MAP Scores Explained
            </Link>.
          </p>
        </section>

        {/* Math vs Reading comparison */}
        <section className="bg-white rounded-3xl border border-[#d2d2d7] p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#1d1d1f]">Math vs Reading: what to expect</h2>
          <p className="text-sm text-[#3d3d3f] leading-relaxed">
            In the early grades the Math and Reading averages are close together. From Grade 6 the Math average
            pulls ahead: in fall of Grade 5 the averages are {mathRit(5, 50)} in Math and {readingRit(5, 50)} in
            Reading, and by Grade 8 they are {mathRit(8, 50)} and {readingRit(8, 50)}. Always compare a score
            with its own subject&rsquo;s norms.
          </p>
          <p className="text-sm text-[#3d3d3f] leading-relaxed">
            Reading growth also slows earlier. See{' '}
            <Link href="/blog/nwea-map-growth-norms" className="text-[#4F46E5] hover:underline font-medium">
              how much a MAP score should rise in a year
            </Link>{' '}
            for the expected gain in each grade.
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
              { href: '/blog/nwea-map-percentile-chart-2026', label: 'NWEA MAP Percentile Chart 2026: Math & Reading by Grade', tag: 'Chart' },
              { href: '/blog/cogat-scores-explained', label: 'CogAT Scores Explained: SAS, Percentile & Stanine', tag: 'CogAT' },
              { href: '/blog/cogat-vs-nwea-map-gifted', label: 'CogAT vs. NWEA MAP for Gifted Identification', tag: 'Comparison' },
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
            <h2 className="text-base font-bold text-[#1d1d1f]">How does your child compare internationally?</h2>
            <p className="text-sm text-[#6e6e73] mt-1">
              Free adaptive benchmark across English, Maths, Verbal &amp; Non-Verbal Reasoning — standardised
              score and percentile in about 30–45 minutes. No account needed to start.
            </p>
          </div>
          <Link
            href="/academic-assessment"
            className="shrink-0 bg-[#4F46E5] hover:bg-indigo-700 text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors text-center"
          >
            Start free assessment →
          </Link>
        </section>
      </main>

      <PublicFooter />
    </div>
  )
}
