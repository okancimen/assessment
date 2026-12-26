import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import GuestStartForm from './GuestStartForm'
import HeroRadarCard from '@/components/personality/HeroRadarCard'

const BASE_URL = 'https://eduentry.com'

export const metadata: Metadata = {
  title: { absolute: 'Free Character Strengths Test for Children | Eduentry' },
  description:
    "Free character strengths test for ages 6–20. You answer, your child doesn't sit a test. See the top 3 strengths in about 5 minutes, free.",
  keywords: [
    'child personality assessment',
    'VIA character strengths test',
    'child strengths and weaknesses',
    'free child personality test',
    'VIA character strengths children',
    'child character assessment online',
    'parenting tools personality',
    'positive psychology child test',
    'child development assessment',
    'AI child personality report',
  ],
  alternates: {
    canonical: `${BASE_URL}/personality-assessment`,
    languages: {
      'en-GB': `${BASE_URL}/personality-assessment`,
      fr: `${BASE_URL}/fr/evaluation-de-personnalite`,
      es: `${BASE_URL}/es/evaluacion-de-personalidad`,
      ar: `${BASE_URL}/ar/taqyim-al-shakhsiya`,
      tr: `${BASE_URL}/tr/kisilik-degerlendirmesi`,
      ru: `${BASE_URL}/ru/otsenka-lichnosti`,
      zh: `${BASE_URL}/zh/xingge-pinggu`,
      'x-default': `${BASE_URL}/personality-assessment`,
    },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website',
    url: `${BASE_URL}/personality-assessment`,
    siteName: 'Eduentry',
    title: 'Free Character Strengths Test for Children — 24 VIA Traits, Ages 6–20 | Eduentry',
    description:
      'Free character strengths test for children aged 6–20. You rate — your child doesn\'t sit a test. Top 3 Signature Strengths, 2 Growth Areas, AI-personalised report in 5 minutes.',
    locale: 'en_GB',
    images: [{ url: `${BASE_URL}/opengraph-image`, width: 1200, height: 630, alt: 'Child Personality Assessment — Eduentry' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Character Strengths Test for Children — 24 VIA Traits, Ages 6–20 | Eduentry',
    description:
      'Free character strengths test for children aged 6–20. You rate — your child doesn\'t sit a test. Top 3 Signature Strengths, 2 Growth Areas, AI-personalised report in 5 minutes.',
    images: [`${BASE_URL}/opengraph-image`],
  },
}

const FAQS = [
  {
    q: 'Why is this a parent-rated test instead of a test for my child?',
    a: "Children's self-perceptions change rapidly, and younger kids can easily get distracted or misunderstand questionnaire formats. As a parent, your daily observations of their real-world behaviours provide the most stable, accurate baseline for an assessment.",
  },
  {
    q: 'What if my child falls right on the edge of an age tier?',
    a: 'Our system calculates the exact age down to the day using their Date of Birth. The questions are mathematically optimised for that precise developmental bracket. Trust the tier the system assigns!',
  },
  {
    q: 'How often should I retake this assessment for my child?',
    a: 'We recommend retaking the test once every 6 to 12 months or when they transition into a new age tier. This lets you track how their character strengths grow and evolve over time.',
  },
  {
    q: 'Is this assessment backed by science?',
    a: 'Yes. Our questions are adapted from the VIA Character Strengths framework — one of the most extensively peer-reviewed positive psychology instruments in the world. It has been validated across cultures and used in studies published in leading psychological journals.',
  },
  {
    q: "How is my child's privacy protected?",
    a: "We never share or sell your child's data. Responses are stored securely and used solely to generate your personalised report. No data is shared with third parties, advertisers, or academic institutions.",
  },
  {
    q: 'What should I do after I see the results?',
    a: "Start with the top 3 AI-recommended exercises from the report. Try one for a week and note any changes in your child's confidence or engagement. Come back to the report whenever you need fresh ideas — the exercises are designed to be woven naturally into daily family routines.",
  },
]

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'Personality Assessment', item: `${BASE_URL}/personality-assessment` },
  ],
}

const PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${BASE_URL}/personality-assessment#webpage`,
  url: `${BASE_URL}/personality-assessment`,
  name: 'Free Character Strengths Test for Children — 24 VIA Traits, Ages 6–20 | Eduentry',
  description: "Free character strengths test for children aged 6–20. Identifies top 3 Signature Strengths, 2 Growth Areas, and AI-personalised development activities.",
  inLanguage: 'en',
  isPartOf: { '@type': 'WebSite', '@id': `${BASE_URL}/#website` },
}

const APP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  '@id': `${BASE_URL}/personality-assessment#app`,
  name: 'Eduentry Child Personality Assessment',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web',
  url: `${BASE_URL}/personality-assessment`,
  description: 'Free VIA-backed character strengths personality assessment for children aged 6–20. Parent-rated survey (~5 min). Identifies top 3 Signature Strengths, 2 Growth Areas, and AI-generated development activities.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', availability: 'https://schema.org/InStock' },
  audience: { '@type': 'EducationalAudience', educationalRole: 'parent' },
  provider: { '@id': `${BASE_URL}/#organization` },
}

const HOWTO_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Take the Eduentry Child Personality Assessment',
  description: 'Free VIA-backed character strengths test for children aged 6–20. Takes about 5 minutes.',
  totalTime: 'PT5M',
  supply: [],
  tool: [],
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Enter your child\'s age', text: 'Go to /personality-assessment and enter your child\'s age to load the right question set for their developmental bracket.' },
    { '@type': 'HowToStep', position: 2, name: 'Rate trait statements', text: 'As a parent, rate 24 to 48 trait statements (depending on age) on a 5-point scale based on what you observe in your child\'s everyday behaviour. Takes around 5 minutes.' },
    { '@type': 'HowToStep', position: 3, name: 'View the top Signature Strengths', text: 'See your child\'s top 3 Signature Strengths instantly, no account required. A free account adds the 2 Growth Areas.' },
    { '@type': 'HowToStep', position: 4, name: 'Read AI-generated development activities', text: 'Each Signature Strength comes with AI-personalised development activities tailored to your child\'s age and strength profile.' },
    { '@type': 'HowToStep', position: 5, name: 'Create a free account to unlock the full profile', text: 'Register to access the complete profile of every strength measured at that age, save results, and track changes over time.' },
  ],
}

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

const VIRTUES = [
  {
    label: 'Wisdom',
    badge: 'bg-blue-100 text-blue-800',
    border: 'border-blue-200',
    traits: ['Curiosity', 'Creativity', 'Love of Learning', 'Perspective', 'Judgment'],
  },
  {
    label: 'Courage',
    badge: 'bg-orange-100 text-orange-800',
    border: 'border-orange-200',
    traits: ['Bravery', 'Perseverance', 'Honesty', 'Zest'],
  },
  {
    label: 'Humanity',
    badge: 'bg-pink-100 text-pink-800',
    border: 'border-pink-200',
    traits: ['Love', 'Kindness', 'Social Intelligence'],
  },
  {
    label: 'Justice',
    badge: 'bg-teal-100 text-teal-800',
    border: 'border-teal-200',
    traits: ['Teamwork', 'Fairness', 'Leadership'],
  },
  {
    label: 'Temperance',
    badge: 'bg-purple-100 text-purple-800',
    border: 'border-purple-200',
    traits: ['Forgiveness', 'Humility', 'Prudence', 'Self-Regulation'],
  },
  {
    label: 'Transcendence',
    badge: 'bg-amber-100 text-amber-800',
    border: 'border-amber-200',
    traits: ['Appreciation of Beauty', 'Gratitude', 'Hope', 'Humor', 'Spirituality'],
  },
]

const TIERS = [
  { label: 'Junior', age: 'Ages 6–9', traits: '12 foundational traits', questions: '24 questions', color: 'bg-blue-50 border-blue-200 text-blue-700' },
  { label: 'Intermediate', age: 'Ages 10–13', traits: '15 traits', questions: '30 questions', color: 'bg-green-50 border-green-200 text-green-700' },
  { label: 'Adolescent', age: 'Ages 14–17', traits: '20 traits', questions: '40 questions', color: 'bg-purple-50 border-purple-200 text-purple-700' },
  { label: 'Young Adult', age: 'Ages 18–20', traits: 'All 24 traits', questions: '48 questions', color: 'bg-orange-50 border-orange-200 text-orange-700' },
]

export default async function PersonalityAssessmentPage({
  searchParams,
}: {
  searchParams?: Promise<{ child_id?: string }>
}) {
  const sp = await searchParams
  const childId = sp?.child_id

  if (childId) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (user) redirect(`/strengths/${childId}/start`)
  }

  const admin = createAdminClient()
  const { count: rawCount } = await admin
    .from('personality_assessments')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'completed')
  const assessmentCount = rawCount && rawCount > 10
    ? Math.floor(rawCount / 10) * 10
    : null

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HOWTO_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      <PublicNav />

      {/* Hero */}
      <section id="start" className="bg-gradient-to-b from-[#f5f3ff] to-white pt-16 pb-12 px-6">
        <div className="max-w-5xl mx-auto lg:grid lg:grid-cols-[1fr_340px] lg:gap-12 lg:items-center">
          <div>
          {assessmentCount && (
            <p className="text-xs text-[#6e6e73] mb-3">
              <span className="font-semibold text-[#1d1d1f]">{assessmentCount.toLocaleString()}+ parents</span> have already discovered their child&apos;s strengths
            </p>
          )}
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-4 py-1.5 mb-6">
            <span className="text-xs font-semibold text-indigo-700 uppercase tracking-wider">VIA Character Strengths · Ages 6–20</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1d1d1f] leading-tight mb-4">
            Discover Your Child&apos;s Unique<br />
            <span className="text-[#4F46E5]">Strengths &amp; Growth Areas</span>
          </h1>
          <p className="text-lg text-[#6e6e73] mb-6 leading-relaxed">
            You rate 24 real observations about your child. We map their character — Signature Strengths, Growth Areas, and an AI action plan. No child testing needed.
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#6e6e73] mb-6">
            {['You rate — child doesn\'t sit a test', 'Free · no account needed', '24–48 questions · ~5 min', 'Ages 6–20'].map((t) => (
              <span key={t} className="flex items-center gap-1">
                <svg className="w-3 h-3 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                {t}
              </span>
            ))}
          </div>
          {/* Mobile-only radar preview — shows what the output looks like before the form */}
          <div className="block lg:hidden mb-6">
            <HeroRadarCard locale="en" />
          </div>
          <GuestStartForm />
          <p className="mt-3 text-sm text-[#6e6e73]">
            Not sure yet?{' '}
            <Link href="/sample-report/personality" className="text-[#4F46E5] hover:underline font-medium">See a sample report</Link>
            {' '}or read{' '}
            <Link href="/character-strengths-survey" className="text-[#4F46E5] hover:underline font-medium">how the survey works</Link>
          </p>
          <p className="mt-1 text-sm text-[#6e6e73]">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-[#4F46E5] hover:underline font-medium">Sign in</Link>
          </p>

          {/* Sample question preview */}
          <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4 max-w-sm">
            <p className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider mb-2">Example question</p>
            <p className="text-sm text-[#1d1d1f] font-medium leading-snug mb-3">
              When facing a difficult task, my child keeps trying even when it gets hard.
            </p>
            <div className="flex items-center gap-1.5">
              {[1,2,3,4,5].map((s) => (
                <span key={s} className={`text-xl leading-none ${s <= 4 ? 'text-amber-400' : 'text-[#d2d2d7]'}`}>★</span>
              ))}
              <span className="ml-2 text-xs text-[#6e6e73]">Quite often</span>
            </div>
          </div>
          </div>
          {/* Desktop radar — right column only */}
          <div className="hidden lg:block">
            <HeroRadarCard locale="en" />
          </div>
        </div>
      </section>

      {/* Why Character Matters */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1d1d1f] mb-6">Why Character Matters More Than Grades</h2>
          <p className="text-lg text-[#6e6e73] leading-relaxed">
            As parents, we often focus entirely on school grades or report cards. But academic scores only tell part of the story. True success and resilience come from a child&apos;s character, emotional habits, and personality strengths. Our assessment helps you look beyond the grades to see who your child is becoming. It highlights what they excel at naturally (their &ldquo;Signature Strengths&rdquo;) and pinpoints the exact areas where they could use a little extra coaching (their &ldquo;Growth Areas&rdquo;).
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-6 bg-[#f5f5f7]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1d1d1f] mb-10 text-center">How It Works</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                step: '1',
                title: 'Smart Age Routing 🗓️',
                desc: "During registration, simply enter your child's Date of Birth. Our system automatically calculates their developmental stage and assigns them to the correct assessment tier.",
              },
              {
                step: '2',
                title: '5-Minute Parent Survey ⭐',
                desc: 'You will answer a series of quick, observation-based, 1-to-5 star questions about behaviours you see every day. No guesswork, no stressful testing for your child.',
              },
              {
                step: '3',
                title: 'AI-Driven Growth Report 🤖',
                desc: 'Our advanced AI analyses your inputs against a globally recognised psychological model to generate a custom, deeply personalised roadmap full of actionable parenting exercises.',
              },
            ].map((s) => (
              <div key={s.step} className="bg-white rounded-3xl border border-[#d2d2d7] p-6 sm:p-8">
                <div className="w-8 h-8 rounded-full bg-[#4F46E5] text-white flex items-center justify-center font-bold text-sm mb-4">{s.step}</div>
                <h3 className="text-base font-bold text-[#1d1d1f] mb-2">{s.title}</h3>
                <p className="text-sm text-[#6e6e73] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Science */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1d1d1f] mb-6">Built on the Gold Standard of Positive Psychology</h2>
          <p className="text-lg text-[#6e6e73] leading-relaxed mb-8">
            Our platform adapts the world-renowned VIA Character Strengths framework, developed by pioneer psychologists Dr. Christopher Peterson and Dr. Martin Seligman. Used in over 190 countries by researchers and educators, this model identifies 24 universal traits grouped under 6 core virtues: Wisdom, Courage, Humanity, Justice, Temperance, and Transcendence.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
            {VIRTUES.map((v) => (
              <div key={v.label} className={`rounded-2xl border ${v.border} bg-white p-5`}>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${v.badge}`}>
                  {v.label}
                </span>
                <ul className="space-y-1.5">
                  {v.traits.map((trait) => (
                    <li key={trait} className="flex items-center gap-2 text-sm text-[#3d3d3f]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d2d2d7] shrink-0" />
                      {trait}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Age Tiers */}
      <section className="py-16 px-6 bg-[#f5f5f7]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1d1d1f] mb-10 text-center">Perfectly Calibrated for Every Stage of Childhood</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TIERS.map((t) => (
              <div key={t.label} className="bg-white rounded-3xl border border-[#d2d2d7] p-6">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border mb-3 ${t.color}`}>{t.age}</span>
                <h3 className="text-base font-bold text-[#1d1d1f] mb-1">{t.label}</h3>
                <p className="text-sm text-[#6e6e73]">{t.traits}</p>
                <p className="text-sm text-[#6e6e73]">{t.questions}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Parents Get */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1d1d1f] mb-10 text-center">What You Walk Away With</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: '🎯',
                title: 'Top 3 Signature Strengths',
                desc: 'The areas where your child naturally shines.',
              },
              {
                icon: '🌱',
                title: '2 Growth Areas (free account)',
                desc: 'Gentle insights into their blind spots or current weaknesses.',
              },
              {
                icon: '🤖',
                title: 'Actionable AI Toolkit',
                desc: 'Tailored, real-world exercises you can practise at home to help them thrive.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-[#f5f5f7] rounded-3xl border border-[#d2d2d7] p-6 sm:p-8">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-base font-bold text-[#1d1d1f] mb-2">{item.title}</h3>
                <p className="text-sm text-[#6e6e73] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-6 bg-[#f5f5f7]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1d1d1f] mb-10 text-center">Frequently Asked Questions</h2>
          <div className="flex flex-col divide-y divide-[#d2d2d7]">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group py-5">
                <summary className="flex justify-between items-start cursor-pointer list-none gap-4">
                  <span className="text-sm font-semibold text-[#1d1d1f] leading-snug">{q}</span>
                  <svg
                    className="w-5 h-5 text-[#4F46E5] shrink-0 mt-0.5 transition-transform group-open:rotate-180"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </summary>
                <p className="mt-3 text-sm text-[#6e6e73] leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-16 px-6 bg-[#4F46E5] text-white text-center">
        <div className="max-w-lg mx-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold">Ready to discover who your child truly is?</h2>
          <GuestStartForm />
          <Link
            href="/academic-assessment"
            className="inline-block bg-indigo-700 text-white hover:bg-indigo-800 font-semibold text-sm px-6 py-3 rounded-xl transition-colors border border-indigo-400"
          >
            Try Academic Test instead →
          </Link>
        </div>
      </section>

      <PublicFooter />
    </div>
  )
}
