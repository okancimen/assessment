import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import { AUTHOR_SCHEMA, AuthorBox } from '@/components/blog/Author'

const URL = 'https://eduentry.com/11-plus/non-verbal-reasoning'

export const metadata: Metadata = {
  title: '11+ Non-Verbal Reasoning Guide 2026: Patterns, Matrices and How to Prepare',
  description:
    'Complete guide to 11+ non-verbal reasoning: pattern completion, matrix puzzles, figure series, spatial rotation and shape codes. Covers GL Assessment and CEM, scoring, and preparation from Year 4.',
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    url: URL,
    title: '11+ Non-Verbal Reasoning Guide 2026: Patterns, Matrices and How to Prepare',
    description: 'Everything about 11+ NVR — pattern completion, matrix puzzles, figure series, spatial rotation. GL vs CEM, SAS scores, preparation strategy.',
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: '11+ Preparation', item: 'https://eduentry.com/11-plus' },
    { '@type': 'ListItem', position: 3, name: 'Non-Verbal Reasoning', item: URL },
  ],
}

const QUESTION_TYPES = [
  {
    type: 'Pattern completion',
    desc: 'A 3×3 or 2×2 grid has one or more cells missing. The child must identify the rule governing the pattern and select the shape that completes it. This is the most common NVR question type and appears in both GL and CEM papers.',
  },
  {
    type: 'Matrix puzzles',
    desc: 'Similar to pattern completion but with explicit rows and columns that each follow a different transformation rule (rotation, reflection, size change, shading change). Tests multi-rule reasoning simultaneously.',
  },
  {
    type: 'Figure series',
    desc: 'A sequence of shapes or diagrams follows a rule — the child must identify the rule and select the next shape in the sequence. Rules can involve rotation, reflection, addition/removal of elements, or combined transformations.',
  },
  {
    type: 'Odd one out (NVR)',
    desc: 'Five shapes are shown; four share a common property (number of sides, type of shading, symmetry) and one does not. The child must identify what property the four share and which shape breaks the rule.',
  },
  {
    type: 'Analogies (NVR)',
    desc: 'Shape A is to Shape B as Shape C is to ___. The relationship between A and B (rotation, reflection, added line, removed element) must be identified and applied to Shape C to find the answer.',
  },
  {
    type: 'Codes / classification',
    desc: 'Each shape in a set is assigned a code letter based on its properties (e.g. number of sides = letter one, shading = letter two). The child must decode the system and apply it to a new shape.',
  },
  {
    type: 'Spatial rotation',
    desc: 'A 3D shape or net is shown from one angle; the child must identify how it looks from a different angle, or which net folds to make a given 3D shape. Tests mental rotation and spatial visualisation.',
  },
  {
    type: 'Reflection / folding',
    desc: 'A shape is reflected in a line or folded along an axis — the child must predict the resulting shape. Tests understanding of symmetry and spatial transformation.',
  },
]

const FAQ = [
  {
    q: 'What is non-verbal reasoning in the 11+?',
    a: 'Non-verbal reasoning (NVR) tests a child\'s ability to think with shapes, patterns and diagrams — without using words. It measures abstract reasoning and spatial intelligence, which are strong predictors of ability in STEM subjects. NVR is a core component of both GL Assessment and CEM 11+ exams and is also the basis of CAT4 Non-Verbal and Spatial batteries used in UAE and international schools.',
  },
  {
    q: 'Is non-verbal reasoning harder than verbal reasoning?',
    a: 'Most children find one easier than the other, depending on their learning style. Children who think visually and enjoy maths and puzzles often find NVR comes more naturally. Children with strong reading and vocabulary skills may find VR easier. Neither is objectively harder — the standardised scoring process adjusts for each cohort.',
  },
  {
    q: 'How is non-verbal reasoning assessed in the 11+?',
    a: 'GL Assessment uses a dedicated Non-Verbal Reasoning paper, typically 45–50 minutes with 70–85 multiple-choice questions. CEM blends NVR with other subjects in a mixed-format paper with very short per-question timing. Both report results as a Standardised Age Score (SAS) on the mean-100, SD-15 scale.',
  },
  {
    q: 'Can you improve at non-verbal reasoning with practice?',
    a: 'Yes, though NVR responds somewhat less to pure coaching than verbal reasoning does, because it tests underlying spatial reasoning rather than learned knowledge. Regular practice with paper-based spatial puzzles, tangrams, and construction toys builds the spatial visualisation skills that underpin NVR performance. Direct practice with question types (especially matrix puzzles and rotation questions) improves speed and accuracy under timed conditions.',
  },
]

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

export default function NonVerbalReasoningPage() {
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
            <span className="text-gray-700">Non-Verbal Reasoning</span>
          </nav>
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 rounded-full px-4 py-1.5 text-sm font-medium mb-5 border border-emerald-100">
            Core 11+ subject · GL Assessment &amp; CEM
          </div>
          <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">11+ Non-Verbal Reasoning</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Non-verbal reasoning tests abstract thinking with shapes, patterns and spatial diagrams — no words
            required. It is a core component of all major 11+ exams and also forms the basis of CAT4 testing
            used in UAE and international schools. Children who struggle with reading can shine in NVR;
            strong NVR scores often predict success in STEM subjects.
          </p>
        </header>

        {/* What NVR tests */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">What non-verbal reasoning measures</h2>
          <p className="text-gray-700 leading-relaxed">
            NVR assesses <strong>fluid intelligence</strong> — the ability to reason about new problems without
            relying on previously learned knowledge. Because it uses diagrams rather than language, it also
            reduces the advantage of a large vocabulary and gives all children a fairer starting point.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Grammar schools weight NVR heavily because it predicts academic potential across subjects, not
            just English. It also correlates closely with CAT4 Non-Verbal and Spatial batteries, so children
            tested in UAE international schools will recognise many of the same question types.
          </p>
        </section>

        {/* Question types */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Non-verbal reasoning question types</h2>
          <div className="grid gap-4">
            {QUESTION_TYPES.map(({ type, desc }) => (
              <div key={type} className="border border-gray-100 rounded-xl p-5 hover:border-emerald-100 transition-colors">
                <h3 className="font-bold text-gray-900 mb-2">{type}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Scoring */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Non-verbal reasoning scores</h2>
          <p className="text-gray-700 leading-relaxed">
            NVR results are reported as a <strong>Standardised Age Score (SAS)</strong> — mean 100, SD 15. The
            same scale is used in GL Assessment, CEM, and CAT4 Non-Verbal tests, so scores are directly
            comparable across providers.
          </p>
          <div className="rounded-xl border border-gray-100 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-700">NVR SAS</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Percentile</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Grammar school indication</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  ['125+', 'Top 5%', 'Super-selective range'],
                  ['115–124', 'Top 16%', 'Most grammar schools — comfortably in range'],
                  ['110–114', 'Top 25%', 'Many grammar schools — often above cut-off'],
                  ['100–109', '37th–63rd', 'Average — further practice recommended'],
                  ['< 100', 'Below 37th', 'Focus on spatial puzzles and pattern recognition'],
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
        </section>

        {/* Preparation */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">How to improve NVR scores</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-6">
              <h3 className="font-bold text-emerald-800 mb-3">Foundational activities</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-emerald-400">•</span>Lego, tangrams, jigsaw puzzles</li>
                <li className="flex gap-2"><span className="text-emerald-400">•</span>Origami and paper folding</li>
                <li className="flex gap-2"><span className="text-emerald-400">•</span>Spatial reasoning mobile apps</li>
                <li className="flex gap-2"><span className="text-emerald-400">•</span>Chess (builds pattern recognition)</li>
                <li className="flex gap-2"><span className="text-emerald-400">•</span>Drawing and geometric art</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-6">
              <h3 className="font-bold text-indigo-800 mb-3">Test-specific preparation</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-indigo-400">•</span>Work through each question type systematically</li>
                <li className="flex gap-2"><span className="text-indigo-400">•</span>Identify the transformation rule before choosing an answer</li>
                <li className="flex gap-2"><span className="text-indigo-400">•</span>Practise rotating shapes mentally without pencil marks</li>
                <li className="flex gap-2"><span className="text-indigo-400">•</span>Timed practice — 30–40 seconds per question</li>
                <li className="flex gap-2"><span className="text-indigo-400">•</span>Review errors to find which question types are weakest</li>
              </ul>
            </div>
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
              { href: '/11-plus/verbal-reasoning', title: 'Verbal Reasoning Guide', desc: 'Analogies, codes, sequences and more' },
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
        <section className="bg-emerald-600 rounded-3xl p-10 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Get your child&rsquo;s NVR score now</h2>
          <p className="text-emerald-100 mb-6 text-sm leading-relaxed max-w-md mx-auto">
            Eduentry&rsquo;s adaptive test gives an instant standardised Non-Verbal Reasoning score
            (mean 100, SD 15) — the same scale as GL Assessment 11+ and CAT4. Free, no subscription.
          </p>
          <Link href="/academic-assessment" className="inline-block bg-white text-emerald-600 px-8 py-4 rounded-xl font-semibold hover:bg-emerald-50 transition-colors">
            Start free NVR assessment →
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
