import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import CtaLink from '@/components/ui/CtaLink'
import { AUTHOR_SCHEMA } from '@/components/blog/Author'
import { REVIEWER_SCHEMA, ReviewedByStamp, ReviewedByBox } from '@/components/blog/ReviewedBy'

export const metadata: Metadata = {
  title: 'Standardised Score Guide (Mean 100, SD 15) & IRT | Eduentry',
  description: 'How Eduentry uses 2PL Item Response Theory and MAP estimation to produce standardised academic scores (mean 100, SD 15) for children aged 6–17, benchmarked internationally.',
  keywords: 'Item Response Theory children, IRT adaptive assessment, standardised score children, MAP estimation, educational benchmarking methodology, adaptive testing UK',
  alternates: { canonical: 'https://eduentry.com/methodology', languages: { 'en-GB': 'https://eduentry.com/methodology', es: 'https://eduentry.com/es/metodologia', tr: 'https://eduentry.com/tr/metodoloji', fr: 'https://eduentry.com/fr/methodologie', ar: 'https://eduentry.com/ar/manhajiyya', ru: 'https://eduentry.com/ru/metodologiya', zh: 'https://eduentry.com/zh/fangfalun', 'x-default': 'https://eduentry.com/methodology' } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: 'Standardised Score Guide (Mean 100, SD 15) & IRT | Eduentry',
    description: '2PL Item Response Theory, MAP estimation, standardised scoring (mean 100, SD 15) and international benchmarking against UK National Curriculum, PISA, US and IB frameworks.',
    url: 'https://eduentry.com/methodology',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Standardised Score Guide (Mean 100, SD 15) & IRT | Eduentry',
    description: '2PL Item Response Theory, MAP estimation and international benchmarking against UK, PISA, US and IB frameworks. Ages 6–17.',
    images: ['https://eduentry.com/methodology/opengraph-image'],
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: 'Methodology', item: 'https://eduentry.com/methodology' },
  ],
}

const METHODOLOGY_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: '2PL IRT Adaptive Testing Methodology — How Eduentry Scores Work',
  description: 'Technical explanation of how Eduentry uses 2-Parameter Logistic Item Response Theory and MAP estimation to produce standardised academic scores and international percentile rankings for children aged 6–17.',
  url: 'https://eduentry.com/methodology',
  datePublished: '2026-01-01T00:00:00+00:00',
  dateModified: '2026-12-09T00:00:00+00:00',
  image: 'https://eduentry.com/methodology/opengraph-image',
  author: { '@id': 'https://eduentry.com/about#ozlem-cimen' },
  reviewer: { '@id': 'https://eduentry.com/about#assessment-methodology-team' },
  publisher: { '@id': 'https://eduentry.com/#organization' },
  about: [
    { '@type': 'Thing', name: 'Item Response Theory' },
    { '@type': 'Thing', name: '2-Parameter Logistic IRT Model' },
    { '@type': 'Thing', name: 'Adaptive Testing' },
    { '@type': 'Thing', name: 'Maximum A Posteriori Estimation' },
    { '@type': 'Thing', name: 'Standardised Scoring' },
    { '@type': 'Thing', name: 'International Academic Benchmarking' },
  ],
}

const METHODOLOGY_FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is Item Response Theory (IRT)?',
      acceptedAnswer: { '@type': 'Answer', text: 'Item Response Theory (IRT) is a statistical framework that models the relationship between a person\'s latent ability and the probability of answering a question correctly. Unlike classical test theory, IRT accounts for question difficulty, discrimination, and guessing. Eduentry uses a 2-Parameter Logistic (2PL) model — the same model used in PISA, CAT4, and NFER standardised assessments.' },
    },
    {
      '@type': 'Question',
      name: 'How does Eduentry calculate a standardised score?',
      acceptedAnswer: { '@type': 'Answer', text: 'After each session, Eduentry applies Maximum A Posteriori (MAP) estimation — a Bayesian method — to estimate a child\'s latent ability (θ) from their pattern of responses. This θ is then linearly transformed to a standardised scale with mean 100 and standard deviation 15, matching the scale used by NFER, GL Assessment, CAT4, and WISC-V.' },
    },
    {
      '@type': 'Question',
      name: 'How does Eduentry select question difficulty?',
      acceptedAnswer: { '@type': 'Answer', text: 'Questions are chosen adaptively so that each item difficulty matches the child\'s current estimated ability. This targets the point of maximum information gain — the same principle used in computer-adaptive tests like the Digital SAT and GRE. The result is a shorter, more precise assessment than a fixed-form test.' },
    },
    {
      '@type': 'Question',
      name: 'How accurate is Eduentry\'s standardised score?',
      acceptedAnswer: { '@type': 'Answer', text: 'Over 15 adaptive questions per subject, the Standard Error of Measurement (SEM) is approximately ±5–7 standardised score points. This is comparable to a short-form professional assessment. Scores should be interpreted as a meaningful diagnostic estimate rather than a single definitive number, and retesting after a period of practice will track genuine progress.' },
    },
    {
      '@type': 'Question',
      name: 'How does Eduentry compare to CAT4, NFER, or GL Assessment?',
      acceptedAnswer: { '@type': 'Answer', text: 'Eduentry uses the same IRT methodology and standardised scoring scale as professional tools including CAT4 and GL Assessment. It is a free, accessible diagnostic designed to identify strengths and gaps and track progress. It is not a replacement for invigilated assessments used in formal school selection, but the standardised score is directly interpretable alongside professional results.' },
    },
  ],
}

export default function MethodologyPage() {
  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(METHODOLOGY_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(METHODOLOGY_FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(AUTHOR_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(REVIEWER_SCHEMA) }} />

      <PublicNav />

      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="mb-12">
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wide mb-3">Methodology</p>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">How Eduentry&rsquo;s Adaptive Assessment Works</h1>
          <p className="text-xl text-gray-500 leading-relaxed mb-6">
            Eduentry uses the same psychometric methodology as professional cognitive assessments —
            Item Response Theory with adaptive questioning — to produce accurate, internationally
            comparable scores for children aged 6–17.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <picture className="flex-shrink-0">
                <source srcSet="/authors/ozlem-cimen-160.webp" type="image/webp" />
                <img src="/authors/ozlem-cimen-160.jpg" alt="Özlem Çimen" width={24} height={24} className="w-6 h-6 rounded-full object-cover object-top" />
              </picture>
              <span>
                Written by <a href="https://eduentry.com/about#ozlem-cimen" rel="author" className="font-semibold text-gray-700 hover:text-indigo-700">Özlem Çimen</a>
                <span className="text-gray-400 mx-1">·</span>
                International Education Consultant
              </span>
            </div>
            <span className="hidden sm:block text-gray-200">|</span>
            <ReviewedByStamp />
          </div>
        </div>

        <div className="prose prose-gray max-w-none space-y-12">

          {/* Adaptive Testing */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Adaptive Testing</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Unlike a fixed test where every child answers the same questions, Eduentry adapts in real time.
              After each answer, the system updates its estimate of the child&apos;s ability level and selects
              the next question to provide maximum measurement precision at that level.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              This means a child who answers correctly receives harder questions; a child who struggles
              receives easier ones. The result: fewer questions are needed to achieve the same measurement
              accuracy as a traditional fixed-length test.
            </p>
            <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6">
              <p className="text-sm font-semibold text-indigo-700 mb-2">Key benefit</p>
              <p className="text-gray-700 text-sm leading-relaxed">
                A 15-question adaptive test can match the accuracy of a 100 question fixed test,
                because every question is chosen to be maximally informative for that specific child.
              </p>
            </div>
          </section>

          {/* IRT */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Item Response Theory (IRT)</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Eduentry uses the <strong>2-Parameter Logistic (2PL) IRT model</strong> — the same model
              used by PISA, large-scale standardised assessments, and professional educational psychologists.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Each question has two parameters:
            </p>
            <ul className="space-y-3 mb-4">
              <li className="flex gap-3">
                <span className="w-2 h-2 rounded-full bg-indigo-400 mt-2 flex-shrink-0" />
                <span className="text-gray-600"><strong className="text-gray-800">Difficulty (b)</strong> — the ability level at which a child has a 50% probability of answering correctly.</span>
              </li>
              <li className="flex gap-3">
                <span className="w-2 h-2 rounded-full bg-indigo-400 mt-2 flex-shrink-0" />
                <span className="text-gray-600"><strong className="text-gray-800">Discrimination (a)</strong> — how well the question differentiates between children just below and just above the difficulty threshold.</span>
              </li>
            </ul>
            <p className="text-gray-600 leading-relaxed">
              Ability estimation uses <strong>Maximum A Posteriori (MAP) estimation</strong> with a
              standard normal prior. After each response, the posterior distribution over ability is
              updated using Bayes&apos; theorem, and the MAP estimate is taken as the current ability estimate.
            </p>
          </section>

          {/* Scoring Scale */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Scoring Scale</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Raw IRT ability estimates (θ) are transformed to a standardised scale with
              <strong> mean 100 and standard deviation 15</strong> — the same scale used by
              CAT4, the 11+ standardised tests, and professional cognitive assessments such as
              WISC and WASI.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Score Range</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Band</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Percentile</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">SD from Mean</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="bg-emerald-50">
                    <td className="py-3 px-4 font-semibold text-emerald-700">120+</td>
                    <td className="py-3 px-4 text-emerald-700">Exceptional</td>
                    <td className="py-3 px-4 text-gray-600">90th+</td>
                    <td className="py-3 px-4 text-gray-600">+1.33σ and above</td>
                  </tr>
                  <tr className="bg-blue-50">
                    <td className="py-3 px-4 font-semibold text-blue-700">110–119</td>
                    <td className="py-3 px-4 text-blue-700">Above Average</td>
                    <td className="py-3 px-4 text-gray-600">75th–90th</td>
                    <td className="py-3 px-4 text-gray-600">+0.67σ to +1.33σ</td>
                  </tr>
                  <tr className="bg-indigo-50">
                    <td className="py-3 px-4 font-semibold text-indigo-700">95–109</td>
                    <td className="py-3 px-4 text-indigo-700">Average</td>
                    <td className="py-3 px-4 text-gray-600">37th–73rd</td>
                    <td className="py-3 px-4 text-gray-600">−0.33σ to +0.67σ</td>
                  </tr>
                  <tr className="bg-amber-50">
                    <td className="py-3 px-4 font-semibold text-amber-700">85–94</td>
                    <td className="py-3 px-4 text-amber-700">Below Average</td>
                    <td className="py-3 px-4 text-gray-600">16th–37th</td>
                    <td className="py-3 px-4 text-gray-600">−1σ to −0.33σ</td>
                  </tr>
                  <tr className="bg-red-50">
                    <td className="py-3 px-4 font-semibold text-red-700">Below 85</td>
                    <td className="py-3 px-4 text-red-700">Needs Support</td>
                    <td className="py-3 px-4 text-gray-600">Below 16th</td>
                    <td className="py-3 px-4 text-gray-600">Below −1σ</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              68% of children score between 85 and 115 (within ±1 standard deviation of the mean).
            </p>
          </section>

          {/* International Benchmarks */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">International Benchmarks</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Eduentry maps each score band to four internationally recognised educational frameworks,
              giving families a global context for their child&apos;s performance.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  flag: '🇬🇧',
                  name: 'UK National Curriculum',
                  detail: 'Scores map to: below expected standard / approaching / meeting / above expected / highly able. Competitive grammar school scores are typically 115+.',
                  color: 'border-blue-100 bg-blue-50',
                },
                {
                  flag: '🇺🇸',
                  name: 'US Grade Levels',
                  detail: 'Scores map to: below / approaching / at / above / significantly above grade level, aligned to Common Core and NAEP proficiency descriptors.',
                  color: 'border-violet-100 bg-violet-50',
                },
                {
                  flag: '🌍',
                  name: 'PISA (OECD)',
                  detail: 'Scores map to PISA proficiency Levels 1–6. Average OECD performance corresponds to approximately Level 3, equivalent to a standardised score near 100.',
                  color: 'border-emerald-100 bg-emerald-50',
                },
                {
                  flag: '🎓',
                  name: 'IB Programme',
                  detail: 'Scores indicate readiness for IB Middle Years Programme, IB Standard Level, or IB Higher Level subjects in the Diploma Programme.',
                  color: 'border-amber-100 bg-amber-50',
                },
              ].map(({ flag, name, detail, color }) => (
                <div key={name} className={`rounded-2xl border p-5 ${color}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{flag}</span>
                    <h3 className="font-semibold text-gray-800 text-sm">{name}</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* What You Learn from the Results */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">What You Learn from the Results</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Unlike a traditional school test that grades a child against a local cohort, a student and their parent
              who complete the Eduentry assessment will receive a comprehensive results screen and a printable report
              showing exactly where the child stands globally.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4 font-medium">Here is exactly what they will learn from the results:</p>
            <ul className="space-y-4 mb-6">
              <li className="flex gap-3">
                <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 block" />
                </span>
                <span className="text-gray-700 leading-relaxed">
                  <strong>Standardised Score and Performance Category</strong> — a score on the mean-100, SD-15 scale,
                  placed into one of five bands: Needs Support (70–84), Below Average (85–94), Average (95–109),
                  Above Average (110–119), or Exceptional (120+).
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 block" />
                </span>
                <span className="text-gray-700 leading-relaxed">
                  <strong>Global Percentile Ranking</strong> — how the child performs compared to same-age peers
                  worldwide, expressed as a percentile (e.g. top 10%, top 25%).
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 block" />
                </span>
                <span className="text-gray-700 leading-relaxed">
                  <strong>Detailed Subject Breakdowns</strong> — individual scores and performance bands for
                  English, Mathematics, Verbal Reasoning, and Non-Verbal Reasoning, so parents and children can
                  see exactly where strengths and gaps lie.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 block" />
                </span>
                <span className="text-gray-700 leading-relaxed">
                  <strong>International Benchmarking</strong> — the score mapped to UK National Curriculum levels,
                  US grade-level equivalents, PISA proficiency levels, and IB programme readiness.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 block" />
                </span>
                <span className="text-gray-700 leading-relaxed">
                  <strong>AI-Generated Personalised Recommendations</strong> — targeted study recommendations
                  based on the child&apos;s specific performance profile, highlighting the areas most likely to
                  improve their overall score.
                </span>
              </li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              Together, these five outputs give families a clear picture of their child&apos;s global standing,
              specific weaknesses, and actionable steps to improve — all from a single 90-minute assessment.
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              Want to see all five on one page?{' '}
              <Link href="/sample-report" className="text-indigo-600 hover:underline font-medium">View the sample report →</Link>
            </p>
          </section>

          {/* Subjects */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Subjects Assessed</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: 'English', icon: '📚', detail: 'Reading comprehension, grammar, vocabulary, spelling, and written language conventions.' },
                { name: 'Mathematics', icon: '🔢', detail: 'Arithmetic, algebra, geometry, statistics, and mathematical problem-solving.' },
                { name: 'Verbal Reasoning', icon: '💬', detail: 'Word analogies, classifications, logical sequences, and language-based problem solving.' },
                { name: 'Non-Verbal Reasoning', icon: '🔷', detail: 'Pattern recognition, spatial reasoning, matrix completion, and visual logic.' },
              ].map(({ name, icon, detail }) => (
                <div key={name} className="bg-gray-50 rounded-2xl border border-gray-100 p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{icon}</span>
                    <h3 className="font-semibold text-gray-800">{name}</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Character Strengths */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Character Strengths Assessment Methodology</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Eduentry&apos;s personality assessment uses a fundamentally different approach from the adaptive IRT academic assessment. Rather than measuring knowledge and reasoning, it quantifies a child&apos;s character traits through structured <strong>parent observation</strong> — rated by the adult who sees the child every day.
            </p>

            <h3 className="text-lg font-bold text-gray-800 mb-3 mt-6">The VIA Character Strengths Framework</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              The assessment is built on the VIA Character Strengths framework, developed by positive psychologists Dr. Martin Seligman and Dr. Neal Mayerson. It identifies 24 universal character traits grouped under 6 core virtues: Wisdom, Courage, Humanity, Justice, Temperance, and Transcendence. The framework has been validated across cultures and is used by researchers in over 190 countries.
            </p>

            <h3 className="text-lg font-bold text-gray-800 mb-3 mt-6">Parent-Rated Survey Design</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Parents complete a short observation-based survey of 1–5 star ratings for behaviours they witness in their child every day. Children do not participate directly. This design is intentional: children&apos;s self-perceptions change rapidly, and parental observation provides a more stable, accurate baseline — particularly for children aged 6–13.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Questions are calibrated to the child&apos;s developmental stage. Four age tiers match both vocabulary and the traits assessed to how character typically develops at each stage:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
              {([
                { tier: 'Junior', age: '6–9', traits: '12 traits', questions: '24 questions', color: 'bg-blue-50 border-blue-200 text-blue-700' },
                { tier: 'Intermediate', age: '10–13', traits: '15 traits', questions: '30 questions', color: 'bg-green-50 border-green-200 text-green-700' },
                { tier: 'Adolescent', age: '14–17', traits: '20 traits', questions: '40 questions', color: 'bg-purple-50 border-purple-200 text-purple-700' },
                { tier: 'Young Adult', age: '18–20', traits: 'All 24 traits', questions: '48 questions', color: 'bg-orange-50 border-orange-200 text-orange-700' },
              ] as const).map((t) => (
                <div key={t.tier} className={`rounded-xl border p-3 text-center ${t.color}`}>
                  <p className="font-bold text-sm mb-0.5">{t.tier}</p>
                  <p className="text-xs opacity-80">{t.age}</p>
                  <p className="text-xs mt-1">{t.traits}</p>
                  <p className="text-xs">{t.questions}</p>
                </div>
              ))}
            </div>

            <h3 className="text-lg font-bold text-gray-800 mb-3 mt-6">What the Report Produces</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Unlike the academic assessment, the personality report does not produce a single standardised score. Instead it ranks traits relative to each other and generates:
            </p>
            <ul className="space-y-3 mb-4">
              <li className="flex gap-3">
                <span className="w-2 h-2 rounded-full bg-indigo-400 mt-2 flex-shrink-0" />
                <span className="text-gray-600"><strong className="text-gray-800">Top 5 Signature Strengths</strong> — the traits where the child scores highest, representing their natural areas of excellence.</span>
              </li>
              <li className="flex gap-3">
                <span className="w-2 h-2 rounded-full bg-indigo-400 mt-2 flex-shrink-0" />
                <span className="text-gray-600"><strong className="text-gray-800">Bottom 3 Growth Areas</strong> — traits with the most room to develop, presented with gentle framing rather than a deficit label.</span>
              </li>
              <li className="flex gap-3">
                <span className="w-2 h-2 rounded-full bg-indigo-400 mt-2 flex-shrink-0" />
                <span className="text-gray-600"><strong className="text-gray-800">AI-Generated Exercises</strong> — tailored, real-world activities the parent can practise at home, specific to the child&apos;s unique strength profile.</span>
              </li>
            </ul>
            <p className="text-gray-600 leading-relaxed">
              Want to see what your child&apos;s character profile looks like?{' '}
              <Link href="/personality-assessment" className="text-indigo-600 hover:underline font-medium">Start the free personality assessment →</Link>
            </p>
          </section>

          {/* Transparency */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Transparency</h2>
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Eduentry offers a robust and adaptive approach to student assessment, generating results that
                provide an accurate representation of each learner&apos;s academic capabilities.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Traditional assessments are often limited by fixed question sets, where performance can be
                unduly affected by the difficulty level of the questions rather than the student&apos;s actual
                ability. Eduentry addresses this limitation through an AI-driven adaptive engine that
                continuously adjusts question difficulty based on each student&apos;s responses, ensuring that
                outcomes reflect true academic potential rather than the structure of the test itself. This
                produces a consistent, fair, and meaningful measure of each learner&apos;s strengths and
                developmental needs.
              </p>
              <p className="text-gray-700 leading-relaxed">
                While Eduentry&apos;s methodology differs from CAT4, GL Assessment, and WISC, its results
                serve as a reliable and actionable basis for educational planning and decision-making. In cases
                where formal diagnostic evaluation is required, Eduentry functions as a valuable complement to
                established psychometric assessment tools.
              </p>
            </div>
          </section>

        </div>

        {/* E-E-A-T: Reviewer bio */}
        <div className="mt-16 mb-10">
          <ReviewedByBox />
        </div>

        {/* Further reading */}
        <div className="mt-10 mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">From the blog</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { href: '/blog/what-is-a-standardised-score', label: 'What Is a Standardised Score?', desc: 'How mean-100, SD-15 scales work and what percentiles actually tell you.' },
              { href: '/blog/global-academic-benchmarks-report-2026', label: 'Global Academic Benchmarks 2026', desc: 'How IRT-based scores compare across PISA, UK National Curriculum, and US grade levels.' },
            ].map(({ href, label, desc }) => (
              <Link key={href} href={href} className="group border border-gray-100 rounded-xl p-5 hover:border-indigo-200 hover:bg-indigo-50/40 transition-colors flex flex-col">
                <div className="font-semibold text-gray-900 text-sm leading-snug mb-2 group-hover:text-indigo-700 transition-colors">{label}</div>
                <div className="text-xs text-gray-500 leading-relaxed">{desc}</div>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-indigo-50 rounded-2xl border border-indigo-100 p-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">See your child&apos;s percentile ranking</h2>
          <p className="text-gray-600 mb-6">Free assessment · Ages 6–17 · Results in an hour</p>
          <CtaLink href="/auth/register" label="methodology_cta" className="inline-block bg-indigo-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-indigo-700 transition-colors">
            Start Free Assessment
          </CtaLink>
        </div>
      </main>

      <PublicFooter />
    </div>
  )
}
