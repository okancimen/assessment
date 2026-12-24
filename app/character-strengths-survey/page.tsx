import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import CtaLink from '@/components/ui/CtaLink'
import { AuthorByline } from '@/components/blog/Author'

const BASE = 'https://eduentry.com'
const CANONICAL = `${BASE}/character-strengths-survey`

export const metadata: Metadata = {
  title: { absolute: 'Free Character Strengths Survey for Children | Eduentry' },
  description:
    'Free character strengths survey for ages 6–20, based on the 24 VIA traits. Parents answer in about 5 minutes and get a personal report. No account needed.',
  keywords:
    'character strengths survey, VIA character strengths children, character strengths test, child character assessment, free character strengths survey, 24 character strengths, VIA survey children',
  alternates: { canonical: CANONICAL, languages: { 'en-GB': CANONICAL, 'x-default': CANONICAL } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: 'Free Child Character Strengths Survey (24 Traits) | Eduentry',
    description:
      'Free VIA-based character strengths survey for children aged 6–20. Parent-rated in 5 minutes — no testing for your child. Instant Signature Strengths, Growth Areas and AI activities.',
    url: CANONICAL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Child Character Strengths Survey (24 Traits) | Eduentry',
    description:
      'Free 24-trait character strengths survey. You rate — your child doesn\'t sit a test. Instant Signature Strengths and Growth Areas report. Ages 6–20.',
    images: [`${BASE}/opengraph-image`],
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Character Strengths Survey', item: CANONICAL },
  ],
}

const APP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Eduentry Child Character Strengths Survey',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web',
  url: CANONICAL,
  description:
    'Free VIA-backed character strengths survey for children aged 6–20. Parent-rated (5 minutes). Identifies top 3 Signature Strengths, 2 Growth Areas, and provides AI-personalised development activities. Based on the 24 universal VIA Character Strengths framework.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', availability: 'https://schema.org/InStock' },
  audience: { '@type': 'EducationalAudience', educationalRole: 'parent' },
  provider: { '@id': `${BASE}/#organization` },
}

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is a character strengths survey?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A character strengths survey identifies a person\'s most prominent positive personality traits — their "strengths of character" — from a validated framework of universal traits. The most widely used framework is the VIA Classification of Character Strengths, which identifies 24 universal traits grouped under 6 core virtues: Wisdom, Courage, Humanity, Justice, Temperance, and Transcendence. For children, a character strengths survey is typically completed by a parent or guardian who observes the child\'s everyday behaviour.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the 24 VIA character strengths?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The 24 VIA Character Strengths are: Creativity, Curiosity, Judgment, Love of Learning, Perspective (Wisdom virtue); Bravery, Perseverance, Honesty, Zest (Courage virtue); Love, Kindness, Social Intelligence (Humanity virtue); Teamwork, Fairness, Leadership (Justice virtue); Forgiveness, Humility, Prudence, Self-Regulation (Temperance virtue); Appreciation of Beauty, Gratitude, Hope, Humor, Spirituality (Transcendence virtue). The VIA framework was developed by Dr. Christopher Peterson and Dr. Martin Seligman and has been validated across 190+ countries.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why is the survey completed by parents rather than by the child?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Children\'s self-perception — especially under age 13 — is often influenced by social desirability bias (wanting to give "good" answers), limited self-awareness, and inconsistent understanding of abstract personality constructs. Parents observe their child\'s actual behaviour every day across a wide range of situations. This makes parent-rated observation more stable, more accurate, and more consistent than a child\'s self-report, particularly for children aged 6–13. For older adolescents (14+), self-assessment is more reliable, though parental observation still adds value.',
      },
    },
    {
      '@type': 'Question',
      name: 'What does the character strengths report show?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Eduentry character strengths report shows: (1) Top 3 Signature Strengths — the traits where your child scores highest, representing their natural areas of excellence; (2) Bottom 2 Growth Areas — the traits with the most room to develop, presented constructively rather than as deficits; (3) AI-personalised development activities — specific, age-appropriate activities tailored to your child\'s unique strength profile that can be woven into daily family routines; (4) Full trait ranking — after creating a free account, you can see every trait measured at their age (12 to 24) ranked from highest to lowest.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does the character strengths survey take?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The survey takes approximately 5 minutes for most parents. The number of questions ranges from 24 (for children aged 6–9) to 48 (for young adults aged 18–20). Questions are observation-based star ratings — you simply rate how often you observe each behaviour in your child. No prior knowledge of psychology is needed.',
      },
    },
    {
      '@type': 'Question',
      name: 'How often should I complete the character strengths survey for my child?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We recommend completing the survey once every 6–12 months, or when your child transitions to a new developmental stage (e.g. starting secondary school, entering adolescence). Character strengths are relatively stable over time but do shift — retesting at intervals lets you track which strengths are growing and identify emerging growth areas before they become entrenched patterns.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is the character strengths framework scientifically validated?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. The VIA Character Strengths framework was developed by Dr. Christopher Peterson and Dr. Martin Seligman (a founder of Positive Psychology), with the VIA Institute on Character. It is one of the most extensively peer-reviewed personality frameworks in positive psychology, with studies published in leading journals and validated across cultures in over 190 countries. Over 10 million people have completed VIA surveys worldwide.',
      },
    },
  ],
}

const VIRTUES = [
  {
    label: 'Wisdom',
    color: 'bg-blue-50 border-blue-200 text-blue-800',
    dot: 'bg-blue-400',
    traits: ['Creativity', 'Curiosity', 'Judgment', 'Love of Learning', 'Perspective'],
  },
  {
    label: 'Courage',
    color: 'bg-orange-50 border-orange-200 text-orange-800',
    dot: 'bg-orange-400',
    traits: ['Bravery', 'Perseverance', 'Honesty', 'Zest'],
  },
  {
    label: 'Humanity',
    color: 'bg-pink-50 border-pink-200 text-pink-800',
    dot: 'bg-pink-400',
    traits: ['Love', 'Kindness', 'Social Intelligence'],
  },
  {
    label: 'Justice',
    color: 'bg-teal-50 border-teal-200 text-teal-800',
    dot: 'bg-teal-400',
    traits: ['Teamwork', 'Fairness', 'Leadership'],
  },
  {
    label: 'Temperance',
    color: 'bg-purple-50 border-purple-200 text-purple-800',
    dot: 'bg-purple-400',
    traits: ['Forgiveness', 'Humility', 'Prudence', 'Self-Regulation'],
  },
  {
    label: 'Transcendence',
    color: 'bg-amber-50 border-amber-200 text-amber-800',
    dot: 'bg-amber-400',
    traits: ['Appreciation of Beauty', 'Gratitude', 'Hope', 'Humor', 'Spirituality'],
  },
]

const TIERS = [
  { label: 'Junior', age: 'Ages 6–9', traits: '12 foundational traits', questions: '24 questions', color: 'bg-blue-50 border-blue-200 text-blue-700' },
  { label: 'Intermediate', age: 'Ages 10–13', traits: '15 traits', questions: '30 questions', color: 'bg-green-50 border-green-200 text-green-700' },
  { label: 'Adolescent', age: 'Ages 14–17', traits: '20 traits', questions: '40 questions', color: 'bg-purple-50 border-purple-200 text-purple-700' },
  { label: 'Young Adult', age: 'Ages 18–20', traits: 'All 24 traits', questions: '48 questions', color: 'bg-orange-50 border-orange-200 text-orange-700' },
]

export default function CharacterStrengthsSurveyPage() {
  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      <PublicNav />

      <main className="max-w-4xl mx-auto px-6 py-16">

        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-10">
          <Link href="/" className="hover:text-gray-700">Home</Link>
          <span className="mx-2">›</span>
          <span className="text-gray-700">Character Strengths Survey</span>
        </nav>

        {/* Hero */}
        <section className="mb-20">
          <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 rounded-full px-4 py-1.5 text-sm font-medium mb-6 border border-violet-100">
            Free · Parent-rated · Ages 6–20 · 5 minutes
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            Free Child Character Strengths Survey —{' '}
            <span className="text-violet-600">24 VIA Traits</span>
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed mb-5 max-w-2xl">
            Discover your child&rsquo;s natural personality strengths using the world&rsquo;s most validated
            positive psychology framework. <strong className="text-gray-700">You rate behaviours you observe
            every day</strong> — your child doesn&rsquo;t sit a test. The result is an instant profile
            showing their top 3 Signature Strengths, 2 Growth Areas, and AI-personalised development activities.
          </p>
          <div className="mb-6">
            <AuthorByline />
          </div>
          <div className="flex flex-wrap gap-3 mb-8">
            <CtaLink href="/personality-assessment" label="char_survey_hero_cta" className="bg-violet-600 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-violet-700 transition-colors shadow-md shadow-violet-100">
              Start character strengths survey
            </CtaLink>
            <Link href="/sample-report/personality" className="text-violet-600 px-7 py-3.5 rounded-xl font-semibold hover:bg-violet-50 transition-colors border border-violet-200">
              See sample report
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-gray-400">
            <span>24–48 questions</span>
            <span className="hidden sm:inline">·</span>
            <span>~5 minutes</span>
            <span className="hidden sm:inline">·</span>
            <span>No child testing needed</span>
            <span className="hidden sm:inline">·</span>
            <span>Ages 6–20</span>
          </div>
        </section>

        {/* What is a character strengths survey */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">What Is a Character Strengths Survey?</h2>
          <p className="text-gray-500 mb-5 leading-relaxed">
            A character strengths survey measures a child&rsquo;s most prominent positive personality traits —
            the parts of their character that come naturally, that they enjoy using, and that contribute to
            their wellbeing and social relationships. Unlike school grades or academic tests, it is not about
            right and wrong answers. It identifies where your child shines and where they have room to grow.
          </p>
          <p className="text-gray-500 mb-6 leading-relaxed">
            Eduentry&rsquo;s survey is built on the{' '}
            <strong className="text-gray-700">VIA Classification of Character Strengths</strong>, developed
            by Dr. Martin Seligman (founder of Positive Psychology, University of Pennsylvania) and
            Dr. Christopher Peterson. The VIA framework has been validated in peer-reviewed research across 190+
            countries and is used by researchers, schools, and therapists worldwide.
          </p>
          <div className="bg-violet-50 border border-violet-100 rounded-2xl p-6">
            <p className="text-sm font-semibold text-violet-700 mb-2">Why character strengths matter</p>
            <p className="text-gray-700 text-sm leading-relaxed">
              Research shows that children who know and regularly use their Signature Strengths report higher
              levels of wellbeing, greater academic engagement, and more positive relationships with peers.
              Knowing a child&rsquo;s strength profile gives parents a concrete, positive vocabulary to
              support their development — beyond grades and test scores.
            </p>
          </div>
        </section>

        {/* The 24 VIA traits */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">The 24 Character Strengths — Organised by Virtue</h2>
          <p className="text-gray-500 mb-8">
            All 24 VIA strengths are grouped under 6 universal virtues that have been identified across
            cultures throughout human history.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {VIRTUES.map(({ label, color, dot, traits }) => (
              <div key={label} className={`rounded-2xl border p-5 ${color.split(' ').slice(0, 2).join(' ')}`}>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${color}`}>
                  {label}
                </span>
                <ul className="space-y-1.5">
                  {traits.map(trait => (
                    <li key={trait} className="flex items-center gap-2 text-sm text-gray-700">
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dot}`} />
                      {trait}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-5">
            Younger children&rsquo;s surveys cover a subset of traits appropriate to their developmental stage.
            See the age tiers below.
          </p>
        </section>

        {/* How the survey works */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">How the Survey Works</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            The survey takes approximately 5 minutes. As a parent, you rate short observation-based statements
            on a 5-star scale. No psychology knowledge is required — you are simply reflecting on what you see
            every day.
          </p>
          <div className="space-y-5">
            {[
              {
                step: '1',
                title: 'Enter your child\'s date of birth',
                desc: 'The system automatically assigns the correct assessment tier (Junior, Intermediate, Adolescent, or Young Adult) based on your child\'s exact age.',
                color: 'bg-violet-100 text-violet-700',
              },
              {
                step: '2',
                title: 'Rate 24–48 trait statements',
                desc: 'You rate each statement on a 1–5 star scale based on how often you observe that behaviour in your child. Example: "When facing a difficult task, my child keeps trying even when it gets hard."',
                color: 'bg-violet-100 text-violet-700',
              },
              {
                step: '3',
                title: 'Receive your instant character profile',
                desc: 'Your child\'s Top 3 Signature Strengths appear immediately, no account required. The 2 Growth Areas, full trait ranking and AI activities are unlocked with a free account.',
                color: 'bg-violet-100 text-violet-700',
              },
            ].map(({ step, title, desc, color }) => (
              <div key={step} className="flex gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm ${color}`}>{step}</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Age tiers */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Calibrated for Every Stage of Childhood</h2>
          <p className="text-gray-500 mb-7 leading-relaxed">
            Character develops differently at different ages. Eduentry uses four developmental tiers, each
            with question vocabulary and trait selection matched to what is observable and meaningful at
            that stage.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TIERS.map(({ label, age, traits, questions, color }) => (
              <div key={label} className={`rounded-2xl border p-5 ${color.split(' ').slice(0, 2).join(' ')}`}>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border mb-3 ${color}`}>{age}</span>
                <h3 className="font-bold text-gray-900 text-sm mb-1">{label}</h3>
                <p className="text-xs text-gray-500">{traits}</p>
                <p className="text-xs text-gray-500">{questions}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What you get */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-7">What You Receive from the Survey</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                icon: '🎯',
                title: 'Top 3 Signature Strengths',
                desc: 'The character strengths where your child scores highest — the traits that come naturally and represent their core positive personality.',
                accent: 'bg-violet-50 border-violet-100',
              },
              {
                icon: '🌱',
                title: '2 Growth Areas',
                desc: 'The traits with the most room to develop. Framed constructively — not as weaknesses, but as opportunities for growth through simple, positive parenting activities.',
                accent: 'bg-green-50 border-green-100',
              },
              {
                icon: '🤖',
                title: 'AI-Personalised Activities',
                desc: 'Tailored, real-world exercises you can try at home — specific to your child\'s strength profile and age, designed to be woven naturally into daily family routines.',
                accent: 'bg-amber-50 border-amber-100',
              },
            ].map(({ icon, title, desc, accent }) => (
              <div key={title} className={`rounded-2xl border p-6 ${accent}`}>
                <div className="text-3xl mb-3">{icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
          <div className="space-y-2">
            {FAQ_SCHEMA.mainEntity.map(({ name, acceptedAnswer }) => (
              <details key={name} className="group border border-gray-100 rounded-xl overflow-hidden">
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none select-none hover:bg-gray-50 transition-colors">
                  <span className="font-semibold text-gray-900 pr-4">{name}</span>
                  <svg className="w-4 h-4 text-gray-400 flex-shrink-0 group-open:rotate-180 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5 pt-1 border-t border-gray-50">
                  <p className="text-sm text-gray-500 leading-relaxed">{acceptedAnswer.text}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Related */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Resources</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { href: '/personality-assessment', label: 'Personality Assessment Hub', desc: 'Full guide to the character strengths personality assessment: VIA framework, age tiers, what parents get', accent: 'text-violet-600', border: 'border-violet-100' },
              { href: '/sample-report/personality', label: 'Character Strengths Sample Report', desc: 'See a complete example of what the character strengths report looks like before you start', accent: 'text-violet-600', border: 'border-violet-100' },
              { href: '/methodology', label: 'Methodology & Scoring', desc: 'How Eduentry\'s academic IRT assessment and character strengths survey methodologies work', accent: 'text-indigo-600', border: 'border-indigo-100' },
              { href: '/', label: 'All Assessments — Eduentry Home', desc: 'Academic, personality, and internship assessments for children aged 6–20', accent: 'text-indigo-600', border: 'border-indigo-100' },
            ].map(({ href, label, desc, accent, border }) => (
              <Link key={href} href={href} className={`border ${border} rounded-2xl p-5 hover:shadow-sm transition-all`}>
                <div className={`text-xs font-semibold mb-1 ${accent}`}>Resource</div>
                <div className="font-bold text-gray-900 mb-1">{label}</div>
                <div className="text-sm text-gray-500">{desc}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-violet-600 rounded-2xl p-10 sm:p-12">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold text-white mb-3">Discover your child&rsquo;s character strengths today</h2>
            <p className="text-violet-200 mb-8 text-lg leading-relaxed">
              24–48 observation-based questions, rated by you in about 5 minutes. Instant Signature Strengths,
              Growth Areas, and AI-personalised activities. Free for all ages 6–20.
            </p>
            <div className="flex flex-wrap gap-3">
              <CtaLink href="/personality-assessment" label="char_survey_bottom_cta" className="bg-white text-violet-600 px-7 py-3.5 rounded-xl font-semibold hover:bg-violet-50 transition-colors">
                Start character strengths survey
              </CtaLink>
              <Link href="/" className="text-violet-200 px-7 py-3.5 rounded-xl font-semibold hover:text-white hover:bg-violet-700 transition-colors border border-violet-500">
                Back to home
              </Link>
            </div>
          </div>
        </section>

      </main>

      <PublicFooter />
    </div>
  )
}
