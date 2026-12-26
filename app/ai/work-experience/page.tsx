import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { cohortText } from '@/app/ai/_lib/cohorts'
import { FELLOWSHIP_LANGUAGES } from '@/app/ai/_lib/fellowship-i18n'

const BASE_URL = 'https://eduentry.ai'
const PAGE_URL = `${BASE_URL}/work-experience`

export const metadata: Metadata = {
  title: { absolute: 'Global Career Fellowship for Ages 14–22 — Eduentry.ai' },
  description:
    'A fee-paying hybrid fellowship for ages 14–22, run by Magenta Networks. US$1,500 a month in the school year, or US$4,500 for 3 months. Start with a free 20-minute test.',
  alternates: { canonical: PAGE_URL, languages: FELLOWSHIP_LANGUAGES },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    title: 'Global Career Fellowship for Ages 14–22 — Eduentry.ai',
    description: 'A fee-paying hybrid fellowship for ages 14–22, run by Magenta Networks. US$1,500 a month in the school year, or US$4,500 for 3 months. Start with a free 20-minute test.',
    url: PAGE_URL,
    siteName: 'Eduentry.ai',
    images: [{ url: `${BASE_URL}/opengraph-image`, width: 1200, height: 630, alt: 'Eduentry.ai Global Career Fellowship' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@eduentrycom',
    creator: '@eduentrycom',
    title: 'Global Career Fellowship for Ages 14–22 — Eduentry.ai',
    description: 'A fee-paying hybrid fellowship for ages 14–22, run by Magenta Networks. US$1,500 a month in the school year, or US$4,500 for 3 months. Start with a free 20-minute test.',
    images: [`${BASE_URL}/opengraph-image`],
  },
}

const TRACKS = [
  {
    icon: '⬡',
    title: 'AI & Software Engineering',
    desc: 'Code analysis, async git workflows, system design logic, and API integration problem solving.',
    color: '#A78BFA',
    bg: 'rgba(167,139,250,0.08)',
    border: 'rgba(167,139,250,0.2)',
    href: 'https://eduentry.ai/tech',
  },
  {
    icon: '◉',
    title: 'Data Analytics & Engineering',
    desc: 'Python, SQL, data pipeline reasoning, chart interpretation, and statistical decision-making.',
    color: '#60A5FA',
    bg: 'rgba(96,165,250,0.08)',
    border: 'rgba(96,165,250,0.2)',
    href: 'https://eduentry.ai/data-analytics',
  },
  {
    icon: '◇',
    title: 'Digital Growth & Marketing',
    desc: 'SEO, AI content workflows, campaign analytics, funnel optimisation, and performance reporting.',
    color: '#34D399',
    bg: 'rgba(52,211,153,0.08)',
    border: 'rgba(52,211,153,0.2)',
    href: 'https://eduentry.ai/digital-marketing',
  },
  {
    icon: '◈',
    title: 'Business Development & Tech Research',
    desc: 'Market research, business communications, competitive analysis, and technical specification writing.',
    color: '#F59E0B',
    bg: 'rgba(245,158,11,0.08)',
    border: 'rgba(245,158,11,0.2)',
    href: 'https://eduentry.ai/business',
  },
]

const faqList = (cohort: ReturnType<typeof cohortText>) => [
  {
    q: 'Who is eligible to apply?',
    a: 'Students aged 14–22, anywhere in the world. University students apply with the fellowship form. School students take our internship readiness test instead. There are no GPA requirements. The top 10% of scorers are invited to a 48-hour practical task, and that task decides who is offered a place. If you are under 18, a parent or guardian must agree before you join.',
  },
  {
    q: 'How much time does the fellowship require?',
    a: 'School students during the school year: 2–3 hours a week. University students, and everyone in the summer programme: 10–15 hours a week for 3 months. 80% is remote work on real projects at companies run by Magenta Networks (Jira, Slack, GitHub). 20% is weekly mentorship syncs with Magenta Networks mentors and the Capstone Demo Day.',
  },
  {
    q: 'Is there a cost to apply or participate?',
    a: 'The AI assessment is free. The fellowship is a fee-paying programme. School students pay US$1,500 per month during the school year, month by month. University students, and everyone in the summer programme, pay US$4,500 in total for 3 months. It is not a salaried job, and you decide whether to join only after you are offered a place.',
  },
  {
    q: 'Can I get a refund if I cancel?',
    a: 'Yes, if you cancel before your start date: you get a full refund. After the start date we do not give refunds. This does not affect your legal rights as a consumer.',
  },
  {
    q: 'What happens after the fellowship?',
    a: 'Fellows receive a verified Eduentry.ai Fellowship Certificate, a detailed skills report, and a Magenta Networks reference.',
  },
  {
    q: 'What is the 48-hour micro-task?',
    a: 'Shortlisted candidates (top 10% of the AI assessment) receive a real Jira/GitHub task matching their chosen track. This is a practical, time-boxed exercise — not a test. It takes approximately 2–4 hours to complete.',
  },
  {
    q: 'When does the next cohort start, and what is the deadline?',
    a: cohort.faq,
  },
]

const SERVICE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Magenta Networks Global Career Fellowship',
  description: 'A fee-paying hybrid fellowship for students aged 14–22, with real projects at companies run by Magenta Networks, weekly mentorship and a certificate. Free assessment, then a practical task for the top 10%.',
  url: `${PAGE_URL}`,
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.ai' },
  serviceType: 'Work Experience Fellowship',
  areaServed: 'Worldwide',
  offers: [
    { '@type': 'Offer', name: 'School year, month by month', availability: 'https://schema.org/InStock', priceSpecification: { '@type': 'UnitPriceSpecification', price: '1500', priceCurrency: 'USD', unitCode: 'MON' } },
    { '@type': 'Offer', name: 'Summer and university, 3 months', availability: 'https://schema.org/InStock', price: '4500', priceCurrency: 'USD' },
  ],
}

const faqJsonLd = (faqs: ReturnType<typeof faqList>) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

export default function WorkExperiencePage() {
  const cohort = cohortText('en')
  const faqs = faqList(cohort)
  return (
    <main className="flex-1 bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSON_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden min-h-screen flex flex-col justify-center px-6 pt-24 pb-20">
        {/* Dot grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.25]"
          style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
        />
        {/* Lavender glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full opacity-[0.12] blur-[140px]" style={{ background: '#A78BFA' }} />
        <div className="pointer-events-none absolute right-0 top-0 w-[400px] h-[400px] rounded-full opacity-[0.06] blur-0 sm:blur-[120px]" style={{ background: '#4141DD' }} />

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-semibold tracking-widest mb-10"
            style={{
              border: '1px solid rgba(167,139,250,0.5)',
              background: 'rgba(167,139,250,0.08)',
              color: '#A78BFA',
              boxShadow: '0 0 24px rgba(167,139,250,0.15)',
            }}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] animate-pulse" />
            {cohort.badge} &nbsp;·&nbsp; UP TO 5 PLACES
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08] mb-6">
            Bridge Your Studies<br />
            <span style={{ background: 'linear-gradient(135deg, #A78BFA 0%, #4141DD 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              to Global Tech Hubs
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-4">
            Take the 20-minute AI Internship Readiness Assessment. The top 10% go on to a practical task
            for a place in our <strong className="text-white">fee-paying hybrid fellowship</strong> for ages 14–22. The assessment is free. The fellowship
            costs US$1,500 per month in the school year, or US$4,500 for 3 months.
          </p>

          <p className="text-sm text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
            Magenta Networks owns Eduentry. Projects are for companies it runs, not outside employers.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <Link
              href="/work-experience/apply"
              className="px-8 py-4 rounded-xl font-semibold text-black text-base transition-all hover:opacity-90 active:scale-[0.98]"
              style={{
                background: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)',
                boxShadow: '0 0 32px rgba(167,139,250,0.35)',
              }}
            >
              Take Free AI Assessment (20 Min)
            </Link>
            <a
              href="#cohort"
              className="px-8 py-4 rounded-xl font-semibold text-white text-base border border-white/20 hover:bg-white/[0.06] transition-all"
            >
              See How It Works
            </a>
          </div>
          <p className="-mt-8 mb-14 text-sm text-gray-400">
            At school? <Link href="/apply" className="text-[#A78BFA] hover:underline">Take the school student test</Link> instead. {cohort.deadline}
          </p>

          {/* Trust bar */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <span className="text-xs text-white/30 uppercase tracking-widest font-mono">Run by</span>
            <a href="https://mgnnetworks.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:opacity-100 opacity-80 transition-opacity cursor-pointer group">
              <Image src="/logos/magenta-networks.png" alt="Magenta Networks" width={28} height={28} className="rounded-sm opacity-90" style={{ filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.1))' }} />
              <span className="text-sm text-white/60 font-medium group-hover:text-white/90 group-hover:underline transition-colors">Magenta Networks</span>
            </a>
            <div className="flex items-center gap-1.5">
              <span className="text-[#A78BFA] text-sm">✦</span>
              <span className="text-sm text-white/60">Claude AI Adaptive Engine</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#60A5FA] text-sm">⬡</span>
              <span className="text-sm text-white/60">Jira & Slack Integration</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#34D399] text-sm">✓</span>
              <span className="text-sm text-white/60">GDPR Compliant</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4 Tracks ────────────────────────────────────────────────────── */}
      <section className="px-6 py-24 bg-[#050505]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-mono tracking-widest text-[#A78BFA] mb-3">EVALUATION TRACKS</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Choose Your Career Track</h2>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto">Your assessment is calibrated to your track. Questions test real-world applied thinking, not memorisation.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {TRACKS.map((t) => (
              <a
                key={t.title}
                href={t.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl p-7 backdrop-blur-sm transition-transform hover:-translate-y-0.5 block"
                style={{ background: t.bg, border: `1px solid ${t.border}` }}
              >
                <div className="text-3xl mb-4" style={{ color: t.color }}>{t.icon}</div>
                <h3 className="font-semibold text-white text-lg mb-2">{t.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{t.desc}</p>
                <p className="mt-4 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: t.color }}>
                  Learn more →
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Fellowship Model ─────────────────────────────────────────────── */}
      <section id="cohort" className="px-6 py-24 bg-black">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-mono tracking-widest text-[#A78BFA] mb-3">THE PROGRAMME</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Hybrid Fellowship, Ages 14–22</h2>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto">Real projects and weekly mentoring. This is a fee-paying programme.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mb-6">
            <div className="rounded-2xl p-8 border border-white/[0.1] bg-white/[0.02]">
              <h3 className="text-xl font-bold text-white mb-4">School year</h3>
              <dl className="text-sm">
                <div className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                  <dt className="text-gray-400">Who</dt>
                  <dd className="text-white text-right">School students</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                  <dt className="text-gray-400">Hours</dt>
                  <dd className="text-white text-right">2–3 a week</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                  <dt className="text-gray-400">Length</dt>
                  <dd className="text-white text-right">Month by month</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                  <dt className="text-gray-400">Price</dt>
                  <dd className="text-white text-right">US$1,500 per month</dd>
                </div>
              </dl>
            </div>
            <div className="rounded-2xl p-8 border border-white/[0.1] bg-white/[0.02]">
              <h3 className="text-xl font-bold text-white mb-4">Summer and university</h3>
              <dl className="text-sm">
                <div className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                  <dt className="text-gray-400">Who</dt>
                  <dd className="text-white text-right">University students, and anyone in summer</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                  <dt className="text-gray-400">Hours</dt>
                  <dd className="text-white text-right">10–15 a week</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                  <dt className="text-gray-400">Length</dt>
                  <dd className="text-white text-right">3 months</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                  <dt className="text-gray-400">Price</dt>
                  <dd className="text-white text-right">US$4,500 in total</dd>
                </div>
              </dl>
            </div>
          </div>
          <p className="text-sm text-gray-400 text-center max-w-2xl mx-auto mb-14">
            Up to 5 students a month. Applications close 7 days before each cohort starts. Full refund if you cancel before your start date; no refunds after it. Under 18? A parent or guardian must agree first.
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            {/* 80% card */}
            <div className="rounded-2xl p-8 border border-[#A78BFA]/20 bg-[#A78BFA]/[0.04]">
              <div className="text-5xl font-black text-[#A78BFA] mb-4">80<span className="text-3xl">%</span></div>
              <h3 className="text-xl font-bold text-white mb-3">Remote Execution</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Work on real projects at companies run by Magenta Networks. Managed entirely through Jira, Slack, and GitHub — the same stack used by global tech teams.
              </p>
              <ul className="space-y-2">
                {['Real company projects', 'Jira task management', 'GitHub version control', 'Slack async comms'].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-white/70">
                    <span className="w-1 h-1 rounded-full bg-[#A78BFA]" />{item}
                  </li>
                ))}
              </ul>
            </div>

            {/* 20% card */}
            <div className="rounded-2xl p-8 border border-[#4141DD]/20 bg-[#4141DD]/[0.04]">
              <div className="text-5xl font-black text-[#818CF8] mb-4">20<span className="text-3xl">%</span></div>
              <h3 className="text-xl font-bold text-white mb-3">Global Mentorship & Syncs</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Weekly code and strategy reviews with Magenta Networks mentors. Culminates in a Capstone Demo Day where fellows present their work to the Magenta Networks team.
              </p>
              <ul className="space-y-2">
                {['Weekly mentor reviews', 'Magenta Networks mentors', 'Capstone Demo Day', 'Verified fellowship certificate'].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-white/70">
                    <span className="w-1 h-1 rounded-full bg-[#818CF8]" />{item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Evaluation Funnel ────────────────────────────────────────────── */}
      <section className="px-6 py-24 bg-[#050505]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-mono tracking-widest text-[#A78BFA] mb-3">SELECTION PROCESS</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">2-Step Evaluation</h2>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto">Rigorous, fast, and fair. Total time investment under 5 hours.</p>
          </div>

          <div className="relative">
            {/* Connector line */}
            <div className="hidden sm:block absolute left-[calc(50%-1px)] top-16 bottom-16 w-px bg-gradient-to-b from-[#A78BFA]/40 to-[#4141DD]/20" />

            <div className="space-y-6">
              {/* Step 1 */}
              <div className="relative flex sm:flex-row flex-col gap-6">
                <div className="sm:w-1/2 sm:pr-10 sm:text-right">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[#A78BFA] mb-2">
                    <span className="w-6 h-6 rounded-full border border-[#A78BFA]/50 flex items-center justify-center text-[10px] font-bold">01</span>
                    STEP ONE
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">20-Minute Adaptive AI Test</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Questions adapt to your answers. Four phases: General Aptitude, Domain Knowledge, Soft Skills (SJT), and Interest Profile.
                  </p>
                  <p className="mt-3 text-xs text-white/40">Free · You need an account so we can save your answers</p>
                </div>
                <div className="hidden sm:flex sm:w-1/2 items-start justify-start sm:pl-10 pt-1">
                  <div className="rounded-xl px-4 py-2 text-xs font-mono border border-[#A78BFA]/20 bg-[#A78BFA]/[0.06] text-[#A78BFA]">
                    AI readiness report in your account
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative flex sm:flex-row flex-col gap-6">
                <div className="hidden sm:flex sm:w-1/2 items-start justify-end sm:pr-10 pt-1">
                  <div className="rounded-xl px-4 py-2 text-xs font-mono border border-[#4141DD]/30 bg-[#4141DD]/[0.06] text-[#818CF8]">
                    Top 10% invited only
                  </div>
                </div>
                <div className="sm:w-1/2 sm:pl-10">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[#818CF8] mb-2">
                    <span className="w-6 h-6 rounded-full border border-[#818CF8]/50 flex items-center justify-center text-[10px] font-bold">02</span>
                    STEP TWO
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">48-Hour Practical Micro-Task</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Real Jira/GitHub task assigned to your track. Shortlisted candidates only. Takes 2–4 hours. Evaluators are Magenta Networks engineers and strategists.
                  </p>
                  <p className="mt-3 text-xs text-white/40">Your result decides whether you are offered a place</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/work-experience/apply"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-black text-base transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)', boxShadow: '0 0 32px rgba(167,139,250,0.3)' }}
            >
              Start Free Assessment →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────────────── */}
      <section className="px-6 py-24 bg-black">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-mono tracking-widest text-[#A78BFA] mb-3">FAQ</p>
            <h2 className="text-3xl font-bold text-white">Common Questions</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group border border-white/[0.08] rounded-xl overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none select-none text-white font-medium hover:bg-white/[0.03] transition-colors">
                  {faq.q}
                  <span className="text-white/40 group-open:rotate-45 transition-transform duration-200 text-xl leading-none flex-shrink-0">+</span>
                </summary>
                <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/[0.05] pt-4">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Further Reading ─────────────────────────────────────────────── */}
      <section className="px-6 py-24 bg-[#050505] border-t border-white/[0.04]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-mono tracking-widest text-[#A78BFA] mb-3">FURTHER READING</p>
            <h2 className="text-3xl font-bold text-white">Further Reading on Work Experience</h2>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto text-sm">General research and guides about work experience. These studies did not look at this programme.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {[
              {
                title: 'OECD Research: The Hidden Power of Teenage Work Experience on Career Outcomes',
                desc: 'What the OECD found about early experience of work and adult job outcomes, and what the research does not say.',
                href: 'https://eduentry.ai/insights/oecd-teenage-work-experience-career-outcomes',
                tag: 'Research',
                color: '#A78BFA',
              },
              {
                title: 'PISA 2025 Says Grades Are Falling — Here\'s Why Work Experience Is the Missing Answer',
                desc: 'What PISA 2025 found in reading and maths, and what it means for students.',
                href: 'https://eduentry.com/blog/pisa-2025-work-experience-student-readiness',
                tag: 'Data',
                color: '#60A5FA',
              },
              {
                title: 'How to Get a Tech Internship Before University: A Complete Guide',
                desc: 'Step-by-step guide for students who want real tech experience before their first year — including what selectors actually look for.',
                href: 'https://eduentry.com/blog/how-to-get-tech-internship-before-university',
                tag: 'Guide',
                color: '#34D399',
              },
              {
                title: 'How to Find an Internship as a Student: The Complete Guide',
                desc: 'Practical playbook covering applications, outreach, and the signals that separate candidates who land placements from those who don\'t.',
                href: 'https://eduentry.com/blog/how-to-find-internship-as-student',
                tag: 'Guide',
                color: '#F59E0B',
              },
            ].map((post) => (
              <a
                key={post.href}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl p-7 border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all"
              >
                <div>
                  <span className="inline-block text-[10px] font-mono tracking-widest px-2 py-0.5 rounded-full mb-4 border" style={{ color: post.color, borderColor: `${post.color}40`, background: `${post.color}12` }}>
                    {post.tag}
                  </span>
                  <h3 className="text-white font-semibold text-sm leading-snug mb-3 group-hover:text-white/90">{post.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{post.desc}</p>
                </div>
                <p className="mt-5 text-xs font-medium group-hover:underline" style={{ color: post.color }}>Read on Eduentry.com →</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="border-t border-white/[0.06] px-6 py-10 bg-black">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="font-bold text-white tracking-tight">EDUENTRY.AI</span>
            <span className="text-white/20">×</span>
            <a href="https://mgnnetworks.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity cursor-pointer group">
              <Image src="/logos/magenta-networks.png" alt="Magenta Networks" width={22} height={22} className="rounded-sm" />
              <span className="text-sm text-white/40 group-hover:text-white/70 group-hover:underline transition-colors">Magenta Networks</span>
            </a>
          </div>
          <div className="flex items-center gap-6 text-sm text-white/40">
            <Link href="/about" className="hover:text-white/70 transition-colors">About</Link>
            <Link href="/privacy" className="hover:text-white/70 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white/70 transition-colors">Terms</Link>
            <a href="https://mgnnetworks.com" target="_blank" rel="noopener noreferrer" className="hover:text-white/70 hover:underline transition-colors">Magenta Networks</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
