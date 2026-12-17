import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import { AuthorByline } from '@/components/blog/Author'

const BASE_URL = 'https://eduentry.com'

export const metadata: Metadata = {
  title: 'Free Internship Readiness Assessment for High School Students — Eduentry',
  description:
    'Free 34-question adaptive internship readiness assessment for students aged 14–22. Find your best-fit track (Tech, Business, Data, Marketing), get a personalised readiness report, and stand out in applications.',
  keywords: [
    'internship readiness assessment',
    'high school internship aptitude test',
    'work experience assessment students',
    'career readiness test high school',
    'internship test for students',
    'free internship assessment UK',
    'student career aptitude test',
    'work experience readiness test',
    'internship assessment ages 14',
    'high school work experience test',
  ],
  alternates: {
    canonical: `${BASE_URL}/internship`,
    languages: {
      'en-GB': `${BASE_URL}/internship`,
      tr: `${BASE_URL}/tr/staj`,
      'x-default': `${BASE_URL}/internship`,
    },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website',
    url: `${BASE_URL}/internship`,
    siteName: 'Eduentry',
    title: 'Free Internship Readiness Assessment for High School Students — Eduentry',
    description:
      'Free 34-question adaptive test for students aged 14–22. Discover your best-fit internship track, get a personalised readiness report, and stand out in applications.',
    locale: 'en_GB',
    images: [{ url: `${BASE_URL}/opengraph-image`, width: 1200, height: 630, alt: 'Internship Readiness Assessment — Eduentry' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Internship Readiness Assessment for High School Students — Eduentry',
    description: 'Free 34-question adaptive test for students aged 14–22. Discover your best-fit track and get a personalised readiness report.',
    images: [`${BASE_URL}/opengraph-image`],
  },
}

const FAQS = [
  {
    q: 'What is the internship readiness assessment?',
    a: 'It is a free 34-question adaptive test that measures your readiness for professional work experience across four tracks: Technology, Business, Data Analytics, and Digital Marketing. The assessment uses the same Item Response Theory (IRT) methodology as PISA and identifies your strongest track, skill gaps, and a personalised improvement plan.',
  },
  {
    q: 'Who is the internship readiness assessment for?',
    a: 'Students aged 14 to 22 who want to pursue a school work placement, sixth-form internship, university internship, or career fellowship programme. It is especially useful before applying for competitive programmes where employers screen candidates by aptitude.',
  },
  {
    q: 'How long does it take?',
    a: 'The assessment contains 34 adaptive questions and takes approximately 20–30 minutes to complete. You can pause and return to it at any time.',
  },
  {
    q: 'What tracks does the assessment cover?',
    a: 'The assessment covers four career tracks: Technology (software, digital tools, analytical thinking), Business (commercial awareness, teamwork, communication), Data Analytics (quantitative reasoning, data interpretation), and Digital Marketing (content, strategy, creative thinking). Your results show which track you are best suited for and what to work on.',
  },
  {
    q: 'Is the assessment free?',
    a: 'Yes, completely free. No subscription, no payment, no premium tiers. Register with an email address and start immediately.',
  },
  {
    q: 'What do I get from the results?',
    a: "You receive a personalised readiness score for your best-fit track, a detailed breakdown of strengths and gaps, and AI-generated recommendations for how to improve your profile before applying for internships. The report can be shared with parents, teachers, or used in a personal statement.",
  },
]

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'Internship Readiness Assessment', item: `${BASE_URL}/internship` },
  ],
}

const APP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `${BASE_URL}/internship#app`,
  name: 'Eduentry Internship Readiness Assessment',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web',
  url: `${BASE_URL}/internship`,
  description: 'Free 34-question adaptive internship readiness assessment for students aged 14–22. Covers Technology, Business, Data Analytics, and Digital Marketing tracks. Standardised scores and personalised readiness report.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', availability: 'https://schema.org/InStock' },
  audience: {
    '@type': 'EducationalAudience',
    educationalRole: 'student',
    suggestedMinAge: 14,
    suggestedMaxAge: 22,
  },
  provider: { '@id': `${BASE_URL}/#organization` },
}

const HOWTO_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Take the Eduentry Internship Readiness Assessment',
  description: 'Free adaptive internship readiness test for students aged 14–22. Takes 20–30 minutes.',
  totalTime: 'PT30M',
  supply: [],
  tool: [],
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Register with your email address', text: 'Create a free account with your email address. No payment required.' },
    { '@type': 'HowToStep', position: 2, name: 'Answer 34 adaptive questions', text: 'Complete 34 adaptive questions covering commercial awareness, analytical reasoning, communication, and digital skills. The assessment adjusts difficulty in real time based on your answers.' },
    { '@type': 'HowToStep', position: 3, name: 'Receive your track recommendation', text: 'See which of the four tracks — Technology, Business, Data Analytics, or Digital Marketing — best matches your profile.' },
    { '@type': 'HowToStep', position: 4, name: 'Read your personalised readiness report', text: 'Get a full readiness score, strength and gap breakdown, and AI-generated recommendations to improve your profile before applying for internships.' },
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

const TRACKS = [
  {
    id: 'tech',
    label: 'Technology',
    icon: '⬡',
    badge: 'bg-blue-100 text-blue-800',
    border: 'border-blue-200',
    desc: 'Software thinking, digital tools, analytical problem-solving',
    skills: ['Logical reasoning', 'Digital literacy', 'Problem decomposition', 'Numerical analysis'],
  },
  {
    id: 'business',
    label: 'Business',
    icon: '◈',
    badge: 'bg-green-100 text-green-800',
    border: 'border-green-200',
    desc: 'Commercial awareness, teamwork, written and verbal communication',
    skills: ['Commercial awareness', 'Communication', 'Teamwork', 'Strategic thinking'],
  },
  {
    id: 'data_analytics',
    label: 'Data Analytics',
    icon: '◉',
    badge: 'bg-purple-100 text-purple-800',
    border: 'border-purple-200',
    desc: 'Quantitative reasoning, data interpretation, evidence-based thinking',
    skills: ['Data interpretation', 'Quantitative reasoning', 'Pattern recognition', 'Critical analysis'],
  },
  {
    id: 'digital_marketing',
    label: 'Digital Marketing',
    icon: '◇',
    badge: 'bg-orange-100 text-orange-800',
    border: 'border-orange-200',
    desc: 'Content strategy, creative thinking, audience and platform understanding',
    skills: ['Creative thinking', 'Content strategy', 'Audience insight', 'Campaign logic'],
  },
]

const RELATED_POSTS = [
  {
    href: '/blog/how-to-get-internship-no-experience-high-school',
    title: 'How to Get an Internship with No Experience in High School',
    desc: '5 practical steps to land a high school internship and enter the professional world.',
  },
  {
    href: '/blog/high-school-internship-benefits-university',
    title: 'Why High School Internships Matter for University',
    desc: 'How internship experience at 14–18 builds self-efficacy and improves university application outcomes.',
  },
  {
    href: '/blog/how-to-find-internship-as-a-student',
    title: "How to Find an Internship as a Student: Parent's Guide",
    desc: 'A practical guide for parents on finding work experience for students aged 14–22.',
  },
]

export default function InternshipPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HOWTO_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      <PublicNav />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#f0fdf4] to-white pt-20 pb-16 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-green-50 border border-green-100 rounded-full px-4 py-1.5 mb-6">
            <span className="text-xs font-semibold text-green-700 uppercase tracking-wider">Adaptive · 4 Tracks · Ages 14–22</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1d1d1f] leading-tight mb-4">
            Discover Your Internship<br />
            <span className="text-green-600">Readiness Score</span>
          </h1>
          <p className="text-lg text-[#6e6e73] mb-6 leading-relaxed">
            34 adaptive questions. Discover your best-fit track — Technology, Business, Data Analytics, or Digital Marketing — and get a personalised action plan to stand out in applications.
          </p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs text-[#6e6e73] mb-6">
            {['Free · no payment needed', 'Ages 14–22', '20–30 minutes', 'Personalised readiness report'].map((t) => (
              <span key={t} className="flex items-center gap-1">
                <svg className="w-3 h-3 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                {t}
              </span>
            ))}
          </div>
          <div className="flex justify-center mb-5">
            <AuthorByline />
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/internship/register"
              className="bg-green-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-md shadow-green-100 text-base"
            >
              Start free assessment →
            </Link>
            <Link
              href="/sample-report"
              className="border border-green-200 text-green-700 px-8 py-4 rounded-xl font-semibold hover:bg-green-50 transition-colors text-base"
            >
              See sample report
            </Link>
          </div>
        </div>
      </section>

      {/* Four Tracks */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1d1d1f] mb-4">Four Career Tracks, One Assessment</h2>
          <p className="text-lg text-[#6e6e73] leading-relaxed mb-10">
            The assessment evaluates your aptitude and readiness across four of the most in-demand early-career tracks. You don&apos;t choose a track before the test — your results reveal which fits you best, and by how much.
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {TRACKS.map((t) => (
              <div key={t.id} className={`rounded-2xl border ${t.border} bg-white p-5`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl font-bold text-gray-400">{t.icon}</span>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${t.badge}`}>{t.label}</span>
                </div>
                <p className="text-sm text-[#6e6e73] mb-3">{t.desc}</p>
                <ul className="space-y-1.5">
                  {t.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2 text-sm text-[#3d3d3f]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d2d2d7] shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-6 bg-[#f5f5f7]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1d1d1f] mb-10 text-center">How It Works</h2>
          <div className="grid sm:grid-cols-4 gap-5">
            {[
              { step: '1', title: 'Register free', desc: 'Create an account with your email. No payment required.' },
              { step: '2', title: 'Complete 34 questions', desc: 'Adaptive questions across commercial, analytical, creative, and digital skills. ~25 minutes.' },
              { step: '3', title: 'See your best-fit track', desc: 'Technology, Business, Data Analytics, or Digital Marketing — ranked by fit.' },
              { step: '4', title: 'Get your action plan', desc: 'AI-generated steps to strengthen your profile and stand out in applications.' },
            ].map((s) => (
              <div key={s.step} className="bg-white rounded-3xl border border-[#d2d2d7] p-5">
                <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-sm mb-3">{s.step}</div>
                <h3 className="text-sm font-bold text-[#1d1d1f] mb-1">{s.title}</h3>
                <p className="text-xs text-[#6e6e73] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1d1d1f] mb-10 text-center">What You Walk Away With</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: '📊',
                title: 'Readiness Score',
                desc: 'A standardised score showing how ready you are for work experience in your best-fit track, relative to other students your age.',
              },
              {
                icon: '🎯',
                title: 'Track Fit Ranking',
                desc: 'All four tracks ranked by how well your aptitude and working style match each one — with score breakdowns.',
              },
              {
                icon: '🤖',
                title: 'AI Action Plan',
                desc: 'Personalised recommendations: what to practise, what to read, and how to present your profile in an application.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-3xl border border-[#d2d2d7] p-6 sm:p-8">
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
                    className="w-5 h-5 text-green-600 shrink-0 mt-0.5 transition-transform group-open:rotate-180"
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

      {/* Related posts */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-[#1d1d1f] mb-6">From the Blog</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {RELATED_POSTS.map(({ href, title, desc }) => (
              <Link key={href} href={href} className="group border border-gray-100 rounded-xl p-5 hover:border-green-200 hover:bg-green-50/40 transition-colors flex flex-col">
                <div className="font-semibold text-gray-900 text-sm leading-snug mb-2 group-hover:text-green-700 transition-colors flex-1">{title}</div>
                <div className="text-xs text-gray-500 leading-relaxed">{desc}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-16 px-6 bg-green-600 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Ready to find your best-fit internship track?</h2>
          <p className="text-green-100 mb-6 text-sm">Free · 34 questions · results in 25 minutes.</p>
          <Link
            href="/internship/register"
            className="inline-block bg-white text-green-700 hover:bg-green-50 font-bold text-base px-8 py-4 rounded-xl transition-colors"
          >
            Start free assessment →
          </Link>
          <p className="mt-5 text-green-100 text-sm">
            Also want to know your academic standing?{' '}
            <Link href="/academic-assessment" className="text-white underline hover:text-green-100 font-medium">
              Try the academic assessment →
            </Link>
          </p>
        </div>
      </section>

      <PublicFooter />
    </div>
  )
}
