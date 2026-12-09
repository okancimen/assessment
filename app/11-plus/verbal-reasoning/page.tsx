import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import { AUTHOR_SCHEMA, AuthorBox } from '@/components/blog/Author'

const URL = 'https://eduentry.com/11-plus/verbal-reasoning'

export const metadata: Metadata = {
  title: '11+ Verbal Reasoning Guide 2026: Question Types, Preparation and What to Expect',
  description:
    'Complete guide to 11+ verbal reasoning: analogies, word codes, sequences, odd word out and more. Covers GL Assessment and CEM question types, what a good score looks like, and how to prepare from Year 4.',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: '11+ Verbal Reasoning Guide 2026: Question Types, Preparation and What to Expect',
    description: 'Complete guide to 11+ VR — analogies, word codes, sequences, odd word out. GL vs CEM differences, scoring, and preparation strategy.',
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: '11+ Preparation', item: 'https://eduentry.com/11-plus' },
    { '@type': 'ListItem', position: 3, name: 'Verbal Reasoning', item: URL },
  ],
}

const QUESTION_TYPES = [
  {
    type: 'Word analogies',
    example: 'Big is to small as hot is to ___',
    desc: 'Find the word that completes a relationship between two pairs. Tests understanding of meaning, opposites, and category relationships.',
  },
  {
    type: 'Letter/number codes',
    example: 'If CAT = 3-1-20, what is DOG?',
    desc: 'Decode a substitution cipher and apply the same logic to encode or decode another word. Tests pattern recognition and systematic thinking.',
  },
  {
    type: 'Odd word out',
    example: 'Which is the odd one out: OAK, ELM, ROSE, BIRCH, ASH?',
    desc: 'Identify the word that does not belong to the same category. Tests vocabulary and classification skills.',
  },
  {
    type: 'Word sequences',
    example: 'Complete the sequence: MONTH, WEEK, ___, HOUR, MINUTE',
    desc: 'Identify a pattern or ordering rule and find the missing word. Tests logical sequencing and vocabulary depth.',
  },
  {
    type: 'Hidden words',
    example: 'Find the hidden word: "The carpenTERmade a chair"',
    desc: 'Identify a word hidden at the boundary between two words in a sentence. Tests attention to detail and vocabulary.',
  },
  {
    type: 'Word connection',
    example: 'Find the word that connects: ___ WORK, ___ HOUSE, ___ FALL',
    desc: 'Find a single word that can precede or follow several given words to form compound words. Tests breadth of vocabulary.',
  },
  {
    type: 'Logical deduction',
    example: 'All fruits are foods. A mango is a fruit. Is a mango a food?',
    desc: 'Apply syllogistic reasoning to reach a valid conclusion. Tests formal logic and careful reading.',
  },
  {
    type: 'Antonyms / synonyms',
    example: 'Find the word most similar to BRAVE: cowardly / courageous / afraid',
    desc: 'Identify words with the same or opposite meaning from given options. Tests vocabulary range and precision.',
  },
]

const FAQ = [
  {
    q: 'What is verbal reasoning in the 11+?',
    a: 'Verbal reasoning (VR) in the 11+ measures a child\'s ability to think and reason with words — finding patterns in language, completing sequences, decoding letter codes, and applying logic. It is a core subject in both GL Assessment and CEM 11+ exams, designed to test underlying reasoning ability rather than curriculum knowledge.',
  },
  {
    q: 'What is a good verbal reasoning score in the 11+?',
    a: 'On the standard SAS scale (mean 100, SD 15), a Verbal Reasoning score of 115 or above is at the 84th percentile — above the qualifying mark for most grammar schools. Super-selective schools in areas like Kent may require 125+. Use Eduentry\'s free assessment to get your child\'s standardised VR score before the actual 11+.',
  },
  {
    q: 'How many questions are in an 11+ verbal reasoning paper?',
    a: 'GL Assessment VR papers typically contain 70–85 questions to be completed in 50 minutes (about 35–42 seconds per question). CEM papers mix VR with other subjects in a shorter time frame with stricter timing — typically 10–18 seconds per question across all sections.',
  },
  {
    q: 'What age should you start verbal reasoning practice?',
    a: 'Most tutors recommend starting from Year 4 (age 8–9) with general vocabulary building and reading. Specific VR practice can begin in Year 5. The core underlying skill — breadth of vocabulary and logical thinking — develops gradually over years, so starting early with reading widely and word games pays dividends even before formal test practice.',
  },
]

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

export default function VerbalReasoningPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(AUTHOR_SCHEMA) }} />
      <PublicNav />

      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-14 space-y-10">
        <header>
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-gray-700">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/11-plus" className="hover:text-gray-700">11+ Preparation</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-700">Verbal Reasoning</span>
          </nav>
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 rounded-full px-4 py-1.5 text-sm font-medium mb-5 border border-indigo-100">
            Core 11+ subject · GL Assessment &amp; CEM
          </div>
          <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">11+ Verbal Reasoning</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Verbal reasoning tests how well children can think with words — recognising patterns, applying logic,
            and working quickly with language under time pressure. It is a core subject in virtually all grammar
            school entrance exams and accounts for a significant proportion of the final standardised score.
          </p>
        </header>

        {/* What is VR */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">What verbal reasoning tests</h2>
          <p className="text-gray-700 leading-relaxed">
            Unlike English comprehension (which tests curriculum knowledge), verbal reasoning deliberately uses
            unfamiliar contexts. The same 11-year-old who finds reading comprehension easy might find VR
            challenging — and vice versa. This is intentional: VR measures <em>reasoning</em> ability, not
            prior learning.
          </p>
          <p className="text-gray-700 leading-relaxed">
            GL Assessment recognises 21 standard verbal reasoning question types. CEM does not publish a fixed
            list but includes most of the same underlying skills in a mixed-format paper with stricter timing.
          </p>
        </section>

        {/* Question types */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Main verbal reasoning question types</h2>
          <div className="grid gap-4">
            {QUESTION_TYPES.map(({ type, example, desc }) => (
              <div key={type} className="border border-gray-100 rounded-xl p-5 hover:border-indigo-100 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900">{type}</h3>
                </div>
                <div className="bg-gray-50 rounded-lg px-4 py-2 text-sm font-mono text-gray-700 mb-3">{example}</div>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Scoring */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">How verbal reasoning is scored</h2>
          <p className="text-gray-700 leading-relaxed">
            Your child&rsquo;s raw score (number of correct answers) is converted to a <strong>Standardised Age Score (SAS)</strong>
            {' '}on a scale with mean 100 and standard deviation 15. This adjusts for your child&rsquo;s exact age in months,
            so a September-born child is not advantaged over an August-born child in the same year group.
          </p>
          <div className="rounded-xl border border-gray-100 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-700">VR SAS</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Percentile</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Grammar school indication</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  ['125+', 'Top 5%', 'Super-selective range (Kent, some London)'],
                  ['115–124', 'Top 16%', 'Most grammar schools — comfortably in range'],
                  ['110–114', 'Top 25%', 'Many grammar schools — often just above cut-off'],
                  ['100–109', '37th–63rd', 'Average — further practice recommended'],
                  ['< 100', 'Below 37th', 'Focus on vocabulary and reasoning skills'],
                ].map(([sas, pct, note]) => (
                  <tr key={sas} className="hover:bg-gray-50/50">
                    <td className="p-4 font-semibold text-gray-800 tabular-nums">{sas}</td>
                    <td className="p-4 text-gray-600">{pct}</td>
                    <td className="p-4 text-gray-500">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400">
            See <Link href="/11-plus/sas-scores" className="text-indigo-600 hover:underline">full SAS-to-percentile table →</Link>
          </p>
        </section>

        {/* Preparation tips */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">How to prepare for 11+ verbal reasoning</h2>
          <div className="space-y-4">
            {[
              { year: 'Year 4–5', tip: 'Wide reading is the single most effective long-term preparation. Vocabulary depth — not just breadth — predicts VR performance. Read challenging books alongside your child and discuss unfamiliar words.' },
              { year: 'Year 5', tip: 'Introduce the main GL question types one by one. Work through word analogies, letter codes, and odd-word-out exercises slowly, focusing on understanding the logic before speed.' },
              { year: 'Year 6', tip: 'Timed practice under realistic conditions. Work through full 50-minute GL VR papers or CEM-style mixed papers. Review every error — most VR mistakes are not random; they reveal a specific gap in vocabulary or reasoning technique.' },
              { year: 'All years', tip: 'Word games (crosswords, Wordle, word association games) build vocabulary in a low-pressure way. Mental arithmetic practice helps with the number-code variants of VR questions.' },
            ].map(({ year, tip }) => (
              <div key={year} className="flex gap-4">
                <div className="flex-shrink-0 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-lg px-3 py-2 h-fit border border-indigo-100">{year}</div>
                <p className="text-gray-700 leading-relaxed text-sm pt-1">{tip}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-gray-900">Frequently asked questions</h2>
          {FAQ.map(({ q, a }) => (
            <div key={q}>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{q}</h3>
              <p className="text-gray-600 leading-relaxed">{a}</p>
            </div>
          ))}
        </section>

        {/* Sibling links */}
        <section className="border border-gray-100 rounded-2xl p-6 bg-gray-50/50">
          <h2 className="text-lg font-bold text-gray-900 mb-4">More 11+ preparation guides</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/11-plus/non-verbal-reasoning', title: 'Non-Verbal Reasoning Guide', desc: 'Patterns, matrices and spatial reasoning' },
              { href: '/11-plus/sas-scores', title: 'SAS Scores Explained', desc: 'What 111, 115, 121 and 130 mean' },
              { href: '/11-plus/gl-vs-cem', title: 'GL vs CEM', desc: 'Which format your area uses' },
            ].map(({ href, title, desc }) => (
              <Link key={href} href={href} className="border border-gray-200 rounded-xl p-4 hover:border-indigo-200 hover:bg-white transition-colors">
                <div className="font-semibold text-gray-900 text-sm">{title}</div>
                <div className="text-xs text-gray-500 mt-1">{desc}</div>
              </Link>
            ))}
            <Link href="/11-plus" className="border border-indigo-100 rounded-xl p-4 hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors">
              <div className="font-semibold text-indigo-700 text-sm">← Back to 11+ hub</div>
              <div className="text-xs text-gray-500 mt-1">Free practice tests with instant SAS scores</div>
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-indigo-600 rounded-3xl p-10 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Get your child&rsquo;s verbal reasoning score today</h2>
          <p className="text-indigo-100 mb-6 text-sm leading-relaxed max-w-md mx-auto">
            Eduentry&rsquo;s free adaptive test gives an instant standardised verbal reasoning score (mean 100, SD 15)
            with a full percentile breakdown — the same scale as GL Assessment 11+ papers.
          </p>
          <Link href="/academic-assessment" className="inline-block bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-indigo-50 transition-colors">
            Start free VR assessment →
          </Link>
        </section>
        <div className="mt-10">
          <AuthorBox locale="en" />
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
