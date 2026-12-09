import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'

const URL = 'https://eduentry.com/us/gifted-program-testing'

export const metadata: Metadata = {
  title: 'US Gifted Program Testing Guide 2026: Thresholds, Tests and How to Prepare',
  description:
    'Complete guide to US gifted program identification: which tests districts use (CogAT, NWEA MAP, NNAT), exact score thresholds, what the multi-criteria process looks like, and how to prepare your child.',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: 'US Gifted Program Testing Guide 2026: Thresholds, Tests and How to Prepare',
    description: 'How US districts identify gifted students — CogAT, MAP, NNAT thresholds, the multi-criteria process, and practical preparation strategies.',
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: 'US Gifted Program Testing', item: 'https://eduentry.com/us' },
    { '@type': 'ListItem', position: 3, name: 'Gifted Program Testing Guide', item: URL },
  ],
}

const FAQ = [
  {
    q: 'What percentage of children qualify for gifted programs?',
    a: 'Most US gifted programs serve the top 3–5% of students academically, though this varies by district and program type. Some use the top 2% (98th percentile and above) as the qualifying threshold; others cast a wider net at the 90th or 95th percentile but then apply additional criteria to narrow the group further.',
  },
  {
    q: 'At what age or grade is gifted testing done?',
    a: 'Most districts conduct initial universal screening in Kindergarten or Grade 1, with some screening again in Grade 2 or 3. Children who do not qualify initially may be referred for re-testing later — particularly if a teacher or parent identifies accelerated ability that was not captured by the screening. Some districts also allow parent-initiated referrals.',
  },
  {
    q: 'What if my child doesn\'t qualify for the gifted program?',
    a: 'Not qualifying for a formal gifted program does not mean a child is not academically strong. Many children score in the 85th–94th percentile — above average but below most program thresholds. Options include: subject-specific acceleration in areas of strength; enrichment activities outside school; requesting differentiation within the standard classroom; or pursuing private school options with ability-based grouping.',
  },
  {
    q: 'How much does CogAT preparation actually help?',
    a: 'CogAT is designed to measure underlying reasoning ability, so direct coaching on test questions has limited impact. However, familiarity with question formats reduces test anxiety and helps children pace themselves correctly. The most effective preparation is sustained long-term: wide reading builds verbal reasoning; puzzles and mathematical games build quantitative and spatial reasoning. These activities improve the underlying skills that the test measures, which transfers to real academic performance.',
  },
  {
    q: 'Can a gifted program decision be appealed?',
    a: 'Yes, in most districts. If you believe the testing did not accurately reflect your child\'s abilities — for example, if they were unwell, anxious, or rushed — you can usually request a re-test or appeal to the gifted review committee. Document any circumstances that may have affected performance. Some districts allow private psychoeducational evaluations (using the WISC-V or similar) as supplementary evidence.',
  },
]

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

const PREP_ACTIVITIES = [
  { activity: 'Wide reading (all ages)', benefit: 'Builds vocabulary and verbal reasoning — the single most effective predictor of CogAT Verbal Battery performance', easy: true },
  { activity: 'Mental arithmetic (Grades 1–5)', benefit: 'Builds number sense and patterns — directly maps to CogAT Quantitative Battery', easy: true },
  { activity: 'Logic puzzles and brain teasers', benefit: 'Builds systematic reasoning and pattern recognition across all CogAT batteries', easy: true },
  { activity: 'Lego, Tangrams, Tetris', benefit: 'Develops spatial reasoning for CogAT Non-Verbal Battery and MAP Geometry', easy: true },
  { activity: 'Chess (Grades 2+)', benefit: 'Develops forward planning, pattern recognition, and abstract reasoning', easy: false },
  { activity: 'Practice CogAT questions (Year 6)', benefit: 'Reduces test anxiety and improves pacing — but only effective after underlying skills are strong', easy: false },
  { activity: 'MAP Growth practice (Year 5+)', benefit: 'Identifying knowledge gaps before the test so achievement scores accurately reflect ability', easy: false },
]

export default function GiftedProgramTestingPage() {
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
            <Link href="/us" className="hover:text-gray-700">US Gifted Program Testing</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-700">Gifted Program Testing Guide</span>
          </nav>
          <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 rounded-full px-4 py-1.5 text-sm font-medium mb-5 border border-purple-100">
            K–8 · CogAT · MAP · NNAT · Multi-criteria
          </div>
          <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">US Gifted Program Testing Guide</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Gifted identification in the US is a multi-step process that varies significantly by district.
            This guide explains the most common path — from universal screening through CogAT to multi-criteria
            committee review — with the score thresholds, preparation strategies, and what to do if your
            child is on the border.
          </p>
        </header>

        {/* The identification process */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">How US gifted identification works</h2>
          <div className="space-y-4">
            {[
              {
                step: '1',
                title: 'Universal cognitive ability screening',
                color: 'bg-indigo-100 text-indigo-700',
                content: (
                  <>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Most districts administer a cognitive ability test — usually <strong>CogAT (Cognitive Abilities Test)</strong>
                      {' '}or <strong>NNAT (Naglieri Nonverbal Ability Test)</strong> — to all students in Kindergarten or Grade 1.
                      This is the primary filter for gifted programme referral.
                    </p>
                    <p className="text-gray-700 text-sm mt-2">
                      <strong>Typical threshold:</strong> Students scoring at or above the <strong>95th percentile</strong> (CogAT Composite SAS ≈ 125) are referred for further evaluation.
                    </p>
                  </>
                ),
              },
              {
                step: '2',
                title: 'Achievement data review',
                color: 'bg-emerald-100 text-emerald-700',
                content: (
                  <>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Students who screen above threshold have their <strong>NWEA MAP Growth</strong> (or other achievement test) scores reviewed. Many districts require both a high reasoning score <em>and</em> a high achievement score.
                    </p>
                    <p className="text-gray-700 text-sm mt-2">
                      <strong>Typical threshold:</strong> MAP Growth at or above the <strong>90th percentile</strong> in Math and/or Reading, depending on programme type.
                    </p>
                  </>
                ),
              },
              {
                step: '3',
                title: 'Teacher recommendation and work samples',
                color: 'bg-amber-100 text-amber-700',
                content: (
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Teacher input about classroom behaviour, pace of learning, and work quality is collected via
                    a structured checklist. For borderline cases, work samples or portfolio evidence may also
                    be submitted by parents. Some districts give teachers a veto over gifted placement for students
                    who score above threshold but show no acceleration in the classroom.
                  </p>
                ),
              },
              {
                step: '4',
                title: 'Gifted review committee decision',
                color: 'bg-purple-100 text-purple-700',
                content: (
                  <p className="text-gray-700 text-sm leading-relaxed">
                    A committee — typically including a gifted coordinator, classroom teachers, and an administrator
                    — reviews all data and makes a placement recommendation. The decision is communicated to parents,
                    with an appeals process available in most districts.
                  </p>
                ),
              },
            ].map(({ step, title, color, content }) => (
              <div key={step} className="flex gap-4">
                <div className={`flex-shrink-0 w-9 h-9 rounded-full font-bold text-sm flex items-center justify-center ${color}`}>{step}</div>
                <div className="flex-1 border border-gray-100 rounded-xl p-5">
                  <h3 className="font-bold text-gray-900 mb-3">{title}</h3>
                  {content}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Score thresholds */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Typical score thresholds by test</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-700">Test</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Score format</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Gifted screening threshold</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  ['CogAT Composite', 'SAS (mean 100, SD 16)', '95th percentile ≈ SAS 125'],
                  ['CogAT Composite (selective)', 'SAS', '98th percentile ≈ SAS 132+'],
                  ['NWEA MAP Math', 'RIT (grade-dependent)', '90th–95th percentile (see norms table)'],
                  ['NWEA MAP Reading', 'RIT (grade-dependent)', '90th–95th percentile (see norms table)'],
                  ['NNAT', 'NNAS (mean 100, SD 15)', '95th percentile ≈ NNAS 125'],
                  ['WISC-V (individual)', 'FSIQ (mean 100, SD 15)', '130+ for most formal gifted identification'],
                ].map(([test, format, threshold]) => (
                  <tr key={test} className="hover:bg-gray-50/50">
                    <td className="p-4 font-semibold text-gray-900">{test}</td>
                    <td className="p-4 text-gray-600">{format}</td>
                    <td className="p-4 text-gray-700">{threshold}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Preparation */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">How to prepare for gifted testing</h2>
          <p className="text-gray-700 leading-relaxed">
            CogAT and cognitive ability tests are designed to resist preparation — but that does not mean
            nothing helps. The most effective preparation builds the underlying skills the tests measure,
            not just familiarity with question formats.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-700">Activity</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Why it helps</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {PREP_ACTIVITIES.map(({ activity, benefit, easy }) => (
                  <tr key={activity} className="hover:bg-gray-50/50">
                    <td className="p-4 font-medium text-gray-800">
                      {activity}
                      {easy && <span className="ml-2 text-xs bg-emerald-50 text-emerald-600 border border-emerald-100 rounded px-1.5 py-0.5">Low effort</span>}
                    </td>
                    <td className="p-4 text-gray-600">{benefit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
              { href: '/blog/gifted-program-testing-guide', title: 'Gifted Program Testing: Full Guide', desc: 'Exact thresholds and what to do next' },
              { href: '/blog/cogat-scores-explained', title: 'CogAT Scores Explained', desc: 'What SAS 121 means — full chart' },
              { href: '/blog/how-to-prepare-gifted-test', title: 'How to Prepare for Gifted Testing', desc: 'What actually raises scores' },
              { href: '/blog/cogat-vs-nwea-map-gifted', title: 'CogAT vs NWEA MAP', desc: 'Which test matters more for placement' },
            ].map(({ href, title, desc }) => (
              <Link key={href} href={href} className="border border-gray-100 rounded-xl p-4 hover:border-purple-200 transition-colors">
                <div className="text-xs font-semibold text-purple-600 mb-1">Guide</div>
                <div className="font-semibold text-gray-900 text-sm">{title}</div>
                <div className="text-xs text-gray-500 mt-1">{desc}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* Sibling links */}
        <section className="border border-gray-100 rounded-2xl p-6 bg-gray-50/50">
          <h2 className="text-lg font-bold text-gray-900 mb-4">More US gifted testing tools</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/us/cogat-score-lookup', title: 'CogAT Score Lookup', desc: 'Enter a Composite SAS for instant percentile' },
              { href: '/us/nwea-map-scores', title: 'NWEA MAP Scores Guide', desc: 'MAP RIT norms by grade and subject' },
            ].map(({ href, title, desc }) => (
              <Link key={href} href={href} className="border border-gray-200 rounded-xl p-4 hover:border-purple-200 hover:bg-white transition-colors">
                <div className="font-semibold text-gray-900 text-sm">{title}</div>
                <div className="text-xs text-gray-500 mt-1">{desc}</div>
              </Link>
            ))}
            <Link href="/us" className="border border-indigo-100 rounded-xl p-4 hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors">
              <div className="font-semibold text-indigo-700 text-sm">← US Gifted Testing hub</div>
              <div className="text-xs text-gray-500 mt-1">CogAT, MAP, gifted identification</div>
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-purple-600 rounded-3xl p-10 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Test your child&rsquo;s reasoning ability</h2>
          <p className="text-purple-100 mb-6 text-sm leading-relaxed max-w-md mx-auto">
            Eduentry&rsquo;s free adaptive test measures verbal and non-verbal reasoning — the same abilities
            tested in CogAT — with an instant standardised score and percentile. Free, no subscription.
          </p>
          <Link href="/academic-assessment" className="inline-block bg-white text-purple-600 px-8 py-4 rounded-xl font-semibold hover:bg-purple-50 transition-colors">
            Start free assessment →
          </Link>
        </section>
      </main>
      <PublicFooter />
    </div>
  )
}
