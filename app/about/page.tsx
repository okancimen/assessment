import type { Metadata } from 'next'
import Link from 'next/link'
import PublicNav from '@/components/layout/PublicNav'
import PublicFooter from '@/components/layout/PublicFooter'
import CtaLink from '@/components/ui/CtaLink'

export const metadata: Metadata = {
  title: { absolute: 'About Eduentry — Free Academic Assessment for Children' },
  description: 'Eduentry is a free adaptive assessment for children aged 6–17. Standardised scores benchmarked against UK National Curriculum, PISA and IB standards.',
  keywords: ['about Eduentry', 'free children assessment platform', 'international academic benchmark', 'adaptive testing children', 'UK PISA IB benchmark', 'free academic assessment ages 6 17'],
  alternates: { canonical: 'https://eduentry.com/about', languages: { 'en-GB': 'https://eduentry.com/about', es: 'https://eduentry.com/es/sobre-nosotros', tr: 'https://eduentry.com/tr/hakkimizda', fr: 'https://eduentry.com/fr/a-propos', ar: 'https://eduentry.com/ar/hawlana', ru: 'https://eduentry.com/ru/o-nas', zh: 'https://eduentry.com/zh/guanyu-women', 'x-default': 'https://eduentry.com/about' } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: 'About Eduentry — Free Academic Assessment for Children',
    description: 'Free adaptive academic assessments benchmarked against UK, PISA, and IB standards. Standardised scores and international percentile rankings for children aged 6–17.',
    url: 'https://eduentry.com/about',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Eduentry — Free Academic Assessment for Children',
    description: 'Free adaptive academic assessments benchmarked against UK, PISA, and IB standards. Standardised scores and international percentile rankings for children aged 6–17.',
    images: ['https://eduentry.com/about/opengraph-image'],
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eduentry.com' },
    { '@type': 'ListItem', position: 2, name: 'About', item: 'https://eduentry.com/about' },
  ],
}

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Who is behind Eduentry?', acceptedAnswer: { '@type': 'Answer', text: 'Eduentry was founded by Özlem Çimen, an education professional with 20+ years of experience as an English teacher, department head, and school administrator at TED Istanbul College, ENKA Schools, and Istanbul International Community School (IICS). She holds an MBA in International Marketing and a Harvard Graduate School of Education certificate.' } },
    { '@type': 'Question', name: 'Is Eduentry free to use?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Eduentry is completely free — no subscriptions, no hidden fees, no premium tiers. The academic assessment, personality assessment, and internship readiness assessment are all free. Create an account, add your child, and start immediately.' } },
    { '@type': 'Question', name: 'What age range does Eduentry cover?', acceptedAnswer: { '@type': 'Answer', text: 'The academic assessment covers ages 6–17. The VIA-based personality assessment covers ages 6–20. The internship readiness assessment is for students aged 14 and above.' } },
    { '@type': 'Question', name: 'What makes Eduentry different from other assessment tools?', acceptedAnswer: { '@type': 'Answer', text: 'Eduentry uses adaptive assessment technology (Item Response Theory) to calibrate questions in real time to each child\'s ability level. This produces more accurate measurements with fewer questions than fixed-format tests. Results are benchmarked against international standards (PISA, UK National Curriculum, IB) and reported as standardised scores with global percentile rankings.' } },
  ],
}

const PROFILE_PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': 'https://eduentry.com/about#profile-page',
  name: 'Özlem Çimen — Founder of Eduentry',
  url: 'https://eduentry.com/about',
  dateCreated: '2026-01-01T00:00:00+00:00',
  dateModified: '2026-10-09T00:00:00+00:00',
  mainEntity: {
    '@type': 'Person',
    '@id': 'https://eduentry.com/about#ozlem-cimen',
    name: 'Özlem Çimen',
    jobTitle: 'Founder & Education Professional',
    description: '20+ years as English teacher, department head, and school administrator at TED Istanbul College, ENKA Schools, and Istanbul International Community School (IICS). MBA in International Marketing, Harvard Graduate School of Education Certificate (Differentiating Instruction, 2008), IB Training Certification (Zurich International School, 2002).',
    url: 'https://eduentry.com/about',
    sameAs: [
      'https://www.edualist.com/en/about/',
      'https://www.edualist.com',
    ],
    image: {
      '@type': 'ImageObject',
      url: 'https://eduentry.com/authors/ozlem-cimen-600.jpg',
    },
    knowsAbout: [
      'Academic assessment',
      'International school admissions',
      'English language teaching',
      'IB curriculum',
      '11+ preparation',
      'Grammar school admissions',
      'Expatriate education',
      'EAL support',
    ],
    alumniOf: [
      { '@type': 'EducationalOrganization', name: 'Harvard Graduate School of Education' },
    ],
    worksFor: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  },
}

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Eduentry',
  url: 'https://eduentry.com',
  logo: 'https://eduentry.com/icon.png',
  description: 'Free AI-powered adaptive academic assessment platform for children aged 6–17. Standardised scores and international percentile rankings across English, Maths, Verbal and Non-Verbal Reasoning.',
  foundingDate: '2026',
  areaServed: 'Worldwide',
  sameAs: [
    'https://www.linkedin.com/company/eduentry',
    'https://x.com/eduentrycom',
    'https://www.youtube.com/@eduentrycom',
    'https://www.instagram.com/eduentrycom',
  ],
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', url: 'https://eduentry.com/about' },
}

const ABOUT_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About Eduentry',
  description: 'Eduentry provides free adaptive academic assessments for children aged 6–17, producing standardised scores and international percentile rankings.',
  url: 'https://eduentry.com/about',
  mainEntity: {
    '@type': 'EducationalOrganization',
    name: 'Eduentry',
    url: 'https://eduentry.com',
    description: 'Free AI-powered adaptive academic assessment platform for children aged 6–17. Standardised scores and international percentile rankings across English, Maths, Verbal and Non-Verbal Reasoning.',
    foundingDate: '2026',
    areaServed: 'Worldwide',
    educationalCredentialAwarded: 'Standardised academic assessment report',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Free Academic Assessments',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'English Assessment', description: 'Comprehension, grammar, spelling and punctuation' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mathematics Assessment', description: 'Number operations, algebra, geometry and data handling' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Verbal Reasoning Assessment', description: 'Problem-solving using words and critical thinking' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Non-Verbal Reasoning Assessment', description: 'Pattern recognition using shapes and abstract visuals' } },
      ],
    },
  },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ABOUT_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PROFILE_PAGE_SCHEMA) }} />

      <PublicNav />

      <main className="max-w-4xl mx-auto px-6 py-16">

        {/* Hero */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            Free for all families
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Free academic assessment<br />
            <span className="text-indigo-600">for every child, everywhere</span>
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Eduentry gives parents a clear, internationally benchmarked picture of where their child stands academically — at no cost, within an hour.
          </p>
        </div>

        {/* Mission */}
        <section className="mb-16 bg-gray-50 rounded-2xl p-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our mission</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Every child deserves to know where they stand — not just relative to their classmates, but against children across the UK and internationally. Professional standardised assessments have traditionally been expensive and inaccessible. Eduentry makes this benchmarking free, instant, and available to any family with an internet connection.
          </p>
        </section>

        {/* How it works */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">How it works</h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Adaptive questions',
                body: 'Our AI generates questions calibrated to your child\'s age and adjusts difficulty in real time based on their responses — the same approach used in PISA and MAP assessments.',
              },
              {
                step: '02',
                title: 'IRT scoring',
                body: 'We use 2-Parameter Logistic Item Response Theory (2PL IRT) to produce a standardised score (mean 100, SD 15) that is statistically comparable across age groups and test sessions.',
              },
              {
                step: '03',
                title: 'International benchmarks',
                body: 'Scores are mapped to percentiles based on UK National Curriculum, PISA, US Common Core, and IB frameworks — so you can see exactly where your child stands globally.',
              },
            ].map(({ step, title, body }) => (
              <div key={step} className="space-y-3">
                <div className="text-3xl font-bold text-indigo-200">{step}</div>
                <h3 className="font-semibold text-gray-900">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Subjects */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Four subjects, one complete picture</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { slug: 'english', label: 'English', desc: 'Comprehension, grammar, spelling, punctuation and vocabulary — aligned to UK KS1–KS4 and Cambridge IGCSE.' },
              { slug: 'maths', label: 'Mathematics', desc: 'Number operations, algebra, geometry, fractions and data handling — benchmarked to PISA numeracy.' },
              { slug: 'verbal-reasoning', label: 'Verbal Reasoning', desc: 'Analogies, word relationships, sequencing and logic — tested in 11+, grammar school, and independent school entrance exams.' },
              { slug: 'non-verbal-reasoning', label: 'Non-Verbal Reasoning', desc: 'Pattern recognition, matrices, sequences and spatial reasoning — assesses problem-solving independent of language.' },
            ].map(({ slug, label, desc }) => (
              <Link key={slug} href={`/subjects/${slug}`} className="group border border-gray-100 rounded-2xl p-6 hover:border-indigo-200 hover:bg-indigo-50/30 transition-colors">
                <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-indigo-700 transition-colors">{label} →</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Technology */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Built on proven science</h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Assessment questions are generated by <strong className="text-gray-800">Claude AI</strong> (Anthropic), constrained to the exact topic, difficulty level, and age range determined by our IRT engine. Each question is calibrated in real time — when a child answers correctly, the next question is harder; when they struggle, it becomes easier.
            </p>
            <p>
              This adaptive approach means shorter tests with greater statistical precision. A typical Eduentry assessment takes under an hour across four subjects and produces a score as reliable as a 90-minute fixed-format test.
            </p>
            <p>
              Read more about our scoring methodology on the <Link href="/methodology" className="text-indigo-600 hover:underline">Methodology page</Link>.
            </p>
          </div>
        </section>

        {/* Ages */}
        <section className="mb-16 border border-gray-100 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ages 6–17</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Eduentry adapts to children across all primary and secondary school years. Questions are generated for the appropriate UK Key Stage or international year level:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            {[
              { range: 'Ages 6–7', label: 'KS1 / Year 1–2' },
              { range: 'Ages 8–10', label: 'KS2 / Year 3–5' },
              { range: 'Ages 11–13', label: 'KS3 / Year 7–9' },
              { range: 'Ages 14–16', label: 'KS4 / Year 10–11' },
            ].map(({ range, label }) => (
              <div key={range} className="bg-gray-50 rounded-xl p-4 text-center">
                <div className="font-semibold text-gray-900">{range}</div>
                <div className="text-gray-500 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Further reading */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">From the blog</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { href: '/blog/what-is-a-standardised-score', label: 'What Is a Standardised Score?', desc: 'How to read percentile rankings and what they mean for your child.' },
              { href: '/blog/global-academic-benchmarks-report-2026', label: 'Global Academic Benchmarks 2026', desc: 'How children in the UK compare against PISA, US, and IB standards.' },
              { href: '/blog/how-to-prepare-for-11-plus', label: 'How to Prepare for the 11+', desc: 'A parent\'s guide to grammar school entry and what scores are competitive.' },
            ].map(({ href, label, desc }) => (
              <Link key={href} href={href} className="group border border-gray-100 rounded-xl p-5 hover:border-indigo-200 hover:bg-indigo-50/40 transition-colors flex flex-col">
                <div className="font-semibold text-gray-900 text-sm leading-snug mb-2 group-hover:text-indigo-700 transition-colors flex-1">{label}</div>
                <div className="text-xs text-gray-500 leading-relaxed">{desc}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* Author */}
        <section className="mb-16" id="ozlem-cimen">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Written by</h2>
          <div className="border border-gray-100 rounded-2xl p-8">
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex-shrink-0">
                <picture>
                  <source srcSet="/authors/ozlem-cimen-160.webp" type="image/webp" />
                  <img
                    src="/authors/ozlem-cimen-160.jpg"
                    alt="Özlem Çimen"
                    width={96}
                    height={96}
                    className="w-24 h-24 rounded-full object-cover object-top"
                  />
                </picture>
              </div>
              <div className="flex-1">
                <div className="flex items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Özlem Çimen</h3>
                    <p className="text-sm text-indigo-600 font-medium mt-0.5">Founder &amp; Education Professional</p>
                  </div>
                </div>
                <div className="space-y-3 text-gray-600 leading-relaxed text-sm">
                  <p>
                    Özlem has 20+ years of experience as an English teacher, department head, and school administrator across TED Istanbul College, ENKA Schools, and Istanbul International Community School (IICS), where she served as Middle School Vice Principal and Head of Foreign Languages.
                  </p>
                  <p>
                    She holds an MBA in International Marketing, a Harvard Graduate School of Education Certificate in Differentiating Instruction (2008), and an IB Training Certification from Zurich International School (2002).
                  </p>
                  <p>
                    As an expatriate mother who raised two children across Singapore, Myanmar, France, Azerbaijan, and Dubai — navigating British, French, and IB curricula — she writes from direct experience of international school transitions and academic benchmarking across systems.
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-3 text-xs">
                  {['IB Curriculum', 'EAL Support', 'International Schools', '11+ Preparation', 'Academic Benchmarking'].map(tag => (
                    <span key={tag} className="bg-gray-100 text-gray-600 rounded-full px-3 py-1">{tag}</span>
                  ))}
                </div>
                <div className="mt-4">
                  <a href="https://www.edualist.com" target="_blank" rel="noopener noreferrer" className="text-sm text-indigo-600 hover:underline">
                    edualist.com →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center bg-indigo-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Start your child&rsquo;s free assessment</h2>
          <p className="text-indigo-100 mb-8 text-lg">Takes under an hour. No payment required. Results immediately.</p>
          <CtaLink href="/auth/register" label="about_cta" className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-indigo-50 transition-colors text-lg">
            Get started free
          </CtaLink>
        </section>

      </main>

      <PublicFooter />
    </div>
  )
}
