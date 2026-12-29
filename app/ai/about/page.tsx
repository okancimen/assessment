import type { Metadata } from 'next'
import Link from 'next/link'

const BASE_URL = 'https://eduentry.ai'
const PAGE_URL = `${BASE_URL}/about`

export const metadata: Metadata = {
  title: { absolute: 'About Eduentry.ai — Internship Readiness Assessment for Students' },
  description:
    'Eduentry.ai is a free adaptive internship assessment platform for UK secondary school students aged 14–18. We measure aptitude, domain knowledge, and workplace skills, and give each student a personalised report.',
  keywords: [
    'about Eduentry',
    'internship assessment platform UK',
    'who is Eduentry',
    'student internship readiness',
    'free internship test UK',
  ],
  alternates: { canonical: PAGE_URL, languages: { 'en-GB': PAGE_URL, 'x-default': PAGE_URL } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website',
    title: 'About Eduentry.ai',
    description: 'Free adaptive internship assessment for UK students aged 14–18. See where you are strong and what to work on before you apply.',
    url: PAGE_URL,
    siteName: 'Eduentry.ai',
    locale: 'en_GB',
    images: [{ url: `${BASE_URL}/opengraph-image`, width: 1200, height: 630, alt: 'Eduentry.ai — About' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Eduentry.ai',
    description: 'Free adaptive internship assessment for UK students aged 14–18. See where you are strong and what to work on before you apply.',
  },
}

export default function AboutPage() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/en` },
      { '@type': 'ListItem', position: 2, name: 'About', item: PAGE_URL },
    ],
  }

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: 'Eduentry',
    url: BASE_URL,
    logo: `${BASE_URL}/icon.png`,
    description:
      'Eduentry builds adaptive assessment tools for students. Eduentry.ai provides free internship readiness assessment for UK secondary school students aged 14–18, measuring aptitude, domain knowledge, and workplace skills across four career tracks.',
    foundingDate: '2023',
    sameAs: ['https://eduentry.com'],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'partnerships',
        email: 'partnerships@eduentry.ai',
        areaServed: 'Worldwide',
        availableLanguage: 'English',
      },
    ],
  }

  const aboutPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': PAGE_URL,
    name: 'About Eduentry.ai',
    url: PAGE_URL,
    description: 'About Eduentry.ai — free adaptive internship assessment for UK students aged 14–18.',
    publisher: { '@id': `${BASE_URL}/#organization` },
  }

  return (
    <main className="flex-1 bg-[#050505] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }} />

      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-16 px-6">
        <div className="pointer-events-none absolute inset-0 opacity-[0.35]" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[#4F46E5] opacity-[0.06] blur-0 sm:blur-[120px]" />
        <div className="max-w-3xl mx-auto relative z-10">
          <nav className="text-sm text-white/40 mb-12">
            <Link href="/en" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white/80">About</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-8">
            About Eduentry.ai
          </h1>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 pb-24">
        <div className="space-y-16">

          <section className="border-t border-white/[0.06] pt-12">
            <h2 className="text-2xl font-bold text-white mb-4">What we do</h2>
            <p className="text-white/50 leading-relaxed mb-4">
              Eduentry.ai is a free adaptive assessment platform for UK secondary school students aged 14–18. We measure internship readiness across four career tracks — Technology, Business, Data Analytics, and Digital Marketing — and produce a personalised AI report that students can use to support internship applications, university personal statements, and career conversations.
            </p>
            <p className="text-white/50 leading-relaxed">
              The assessment consists of 34 questions across four phases: General Aptitude (verbal and numerical reasoning), Domain Knowledge (track-specific applied skills), Workplace Skills (situational judgement), and an Interest Profile (track alignment and working style). It is fully adaptive — question difficulty adjusts in real time based on each student&apos;s responses — and takes approximately 20 minutes to complete. Results are scored instantly and the readiness report is available immediately on completion.
            </p>
          </section>

          <section className="border-t border-white/[0.06] pt-12">
            <h2 className="text-2xl font-bold text-white mb-4">Why we built it</h2>
            <p className="text-white/50 leading-relaxed mb-4">
              Access to quality internship experience is heavily skewed by background. Students from higher-income families benefit from informal networks — parental contacts, alumni connections, fee-paying school relationships with employers — that are structurally unavailable to the majority of UK secondary school students. The students who most need a verifiable track record of professional readiness are precisely those least likely to have one.
            </p>
            <p className="text-white/50 leading-relaxed mb-4">
              At the same time, employers running internship and work experience programmes face the opposite problem: a high volume of undifferentiated applications with no reliable signal of candidate readiness. CVs written by 15-year-olds do not carry useful information. School references are not standardised. Interview processes at scale are expensive and slow.
            </p>
            <p className="text-white/50 leading-relaxed">
              Eduentry.ai was built to help with this. A free assessment gives every student, regardless of background, a clear picture of their strengths and what to practise. It is a preparation tool: we do not arrange internships, and it does not replace an employer’s own selection.
            </p>
          </section>

          <section className="border-t border-white/[0.06] pt-12">
            <h2 className="text-2xl font-bold text-white mb-4">Our assessment methodology</h2>
            <p className="text-white/50 leading-relaxed mb-4">
              The assessment is adaptive: questions get harder when a student answers well and easier when they do not. Each phase is scored from 0 to 100. The scores come from our own test. They are not nationally standardised and do not rank a student against others.
            </p>
            <p className="text-white/50 leading-relaxed mb-4">
              The General Aptitude phase measures fluid reasoning — the ability to identify patterns, draw inferences, and process new information — which is useful in any unfamiliar work setting. The Domain Knowledge phase tests applied understanding of track-specific concepts through scenario-based questions that mirror real workplace decisions. The Workplace Skills phase uses a situational judgement format, presenting students with professional scenarios and asking them to evaluate the effectiveness of different responses. The Interest Profile maps stated preferences against validated work style dimensions to assess track alignment.
            </p>
            <p className="text-white/50 leading-relaxed">
              The AI-written readiness report synthesises scores across all four phases into a personalised narrative. It identifies where a student performed strongest, where development would have the greatest impact, and what their profile suggests about their readiness for different types of professional environment. The report is written in plain English and designed to be shared directly with employers and career advisors.
            </p>
          </section>

          <section className="border-t border-white/[0.06] pt-12">
            <h2 className="text-2xl font-bold text-white mb-4">The four tracks</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { href: '/tech',              label: 'Technology',        desc: 'Coding logic, algorithms, cybersecurity, UX design, and software development concepts.' },
                { href: '/business',          label: 'Business',          desc: 'Market analysis, financial literacy, business case reasoning, and commercial strategy.' },
                { href: '/data-analytics',    label: 'Data Analytics',    desc: 'Chart reading, statistics, spreadsheet logic, SQL fundamentals, and data storytelling.' },
                { href: '/digital-marketing', label: 'Digital Marketing', desc: 'SEO, social media strategy, content marketing, analytics, and campaign planning.' },
              ].map(({ href, label, desc }) => (
                <Link
                  key={href}
                  href={href}
                  className="border border-white/[0.08] rounded-xl p-5 hover:border-[#4F46E5]/50 transition-colors"
                >
                  <h3 className="font-semibold text-white mb-1">{label} →</h3>
                  <div className="text-sm text-white/50">{desc}</div>
                </Link>
              ))}
            </div>
          </section>

          <section className="border-t border-white/[0.06] pt-12">
            <h2 className="text-2xl font-bold text-white mb-4">What a score can and cannot tell you</h2>
            <p className="text-white/50 leading-relaxed mb-4">
              A score shows how you did on one test on one day. It is useful for spotting a gap: a student with a high Aptitude score and a lower Domain Knowledge score, for example, usually needs to learn the vocabulary of the field, not to work on reasoning. It is also useful for finding something specific to say in an application about what you practised and why.
            </p>
            <p className="text-white/50 leading-relaxed">
              It does not predict whether an employer will offer you a place, it is not a qualification, and we know of no university or employer that requires it. Your grades, projects and experience matter more. If you want to prepare first, our{' '}
              <Link href="/insights" className="text-[#818CF8] hover:underline">guides for students</Link>
              {' '}cover aptitude tests, work experience and applications.
            </p>
          </section>

          <section className="border-t border-white/[0.06] pt-12">
            <h2 className="text-2xl font-bold text-white mb-4">Privacy and data</h2>
            <p className="text-white/50 leading-relaxed mb-4">
              Student data is processed in accordance with UK GDPR. Assessment answers and reports are stored in your account. We use service providers to run the site, including Anthropic’s AI for questions and reports; the privacy policy lists them and what they receive. Students control their own reports — employers and schools see only what students choose to share with them. We do not sell student data.
            </p>
            <p className="text-white/50 leading-relaxed">
              For schools and employers accessing cohort-level data through a partnership arrangement, aggregated dashboard data is provided under a data processing agreement. Individual student reports remain under student control at all times.
            </p>
          </section>

          <section className="border-t border-white/[0.06] pt-12">
            <h2 className="text-2xl font-bold text-white mb-4">Who is behind Eduentry</h2>
            <p className="text-white/50 leading-relaxed mb-4">
              Eduentry.ai is operated by Eduentry, the same organisation behind{' '}
              <a href="https://eduentry.com" className="text-[#818CF8] hover:underline">eduentry.com</a>
              {' '}— an adaptive assessment platform used by families and schools for academic testing and university admissions preparation across the UK, the Netherlands, the UAE, Canada, and Australia.
            </p>
            <p className="text-white/50 leading-relaxed">
              Eduentry.ai extends this expertise into the internship and early careers space, using the same adaptive approach to help secondary school students see how ready they are for a workplace.
            </p>
            <p className="text-white/50 leading-relaxed mt-4">
              Eduentry is owned by Magenta Networks. Magenta Networks also runs a separate, fee-paying{' '}
              <Link href="/work-experience" className="text-[#818CF8] hover:underline">fellowship programme</Link>
              {' '}for students aged 14–22, who work on projects at companies in its own group. The assessment on this site is free whether or not you are interested in the fellowship.
            </p>
          </section>

          <section className="border-t border-white/[0.06] pt-12">
            <h2 className="text-2xl font-bold text-white mb-4">Contact</h2>
            <div className="space-y-2 text-white/50">
              <p>
                <strong className="text-white">Partnerships and schools:</strong>{' '}
                <a href="mailto:partnerships@eduentry.ai" className="text-[#818CF8] hover:underline">
                  partnerships@eduentry.ai
                </a>
              </p>
              <p>
                <strong className="text-white">Students:</strong>{' '}
                <Link href="/apply" className="text-[#818CF8] hover:underline">Apply free →</Link>
              </p>
            </div>
          </section>

        </div>
      </div>
    </main>
  )
}
