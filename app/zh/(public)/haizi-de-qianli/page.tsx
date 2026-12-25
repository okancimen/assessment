import type { Metadata } from 'next'
import { POTENTIAL_LANGUAGES } from '@/lib/page-alternates'
import Link from 'next/link'

const BASE_URL = 'https://eduentry.com'
const REGISTER_URL = '/zh/xueshu-pinggu'

export const metadata: Metadata = {
  title: '孩子的真实认知现状如何？— 免费学业评估',
  description:
    '通过免费自适应测试，了解孩子在语文、数学和推理方面的表现。共60道题，约30–45分钟，分数为估算值。',
  keywords: [
    '孩子的认知现状如何',
    '孩子在同龄人中的学业位置',
    '儿童认知现状测试',
    '儿童认知评估',
    '免费儿童测试',
    '儿童潜力测试',
    '免费认知能力测试',
    '儿童学业评估',
    '儿童语言推理测试',
    '自适应测试儿童',
    '免费儿童智商测试',
    '儿童成绩分析',
  ],
  alternates: {
    canonical: `${BASE_URL}/zh/haizi-de-qianli`,
    languages: POTENTIAL_LANGUAGES,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website',
    url: `${BASE_URL}/zh/haizi-de-qianli`,
    siteName: 'Eduentry',
    title: '孩子的真实认知现状如何？— 免费学业评估',
    description: '通过免费自适应测试，了解孩子在语文、数学和推理方面的表现。共60道题，约30–45分钟，分数为估算值。',
    locale: 'zh_CN',
    images: [{ url: `${BASE_URL}/zh/opengraph-image`, width: 1200, height: 630, alt: '您孩子的认知评估 — Eduentry' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '孩子的真实认知现状如何？— 免费学业评估',
    description: '通过免费自适应测试，了解孩子在语文、数学和推理方面的表现。共60道题，约30–45分钟，分数为估算值。',
    images: [`${BASE_URL}/zh/opengraph-image`],
  },
}

const DOMAINS = [
  {
    icon: '📖',
    title: '阅读与语言能力',
    desc: '阅读理解、语法和词汇量。分析文章并进行推断的能力。',
  },
  {
    icon: '📐',
    title: '数学与数字推理',
    desc: '算术、代数、几何和数据解释。与课程无关的数字推理能力。',
  },
  {
    icon: '🧠',
    title: '语言推理',
    desc: '类比、分类和语言逻辑。通过语言思考并建立联系的能力。',
  },
  {
    icon: '🔷',
    title: '非语言空间推理',
    desc: '模式识别、空间推理和抽象矩阵。对STEM领域最为关键的认知领域。',
  },
]

const SCIENCE_POINTS = [
  {
    title: '计算机自适应测试（CAT）',
    desc: '每道题的难度取决于之前的回答。答对后题目更难，答错后题目更容易。每个科目15道题。',
  },
  {
    title: '双参数逻辑斯蒂IRT模型（2PL）',
    desc: '分数采用题目反应理论（2PL），根据作答情况和题目难度计算。它比单纯的答对题数更有参考价值，但仍是估算值，而不是精确测量。',
  },
  {
    title: '全球标准量表',
    desc: '平均分100、标准差15的量表。分数为估算值，并非基于全国或国际儿童样本，也不能与官方考试成绩互换。',
  },
]

const FAQS = [
  {
    q: '孩子的认知现状评估显示什么？',
    a: '评估涵盖四个领域：语文、数学、语言推理和非语言推理。每个领域给出一个估算分数（平均分为100的量表）和百分位。百分位根据标准正态曲线计算，并不是与真实学生的排名。',
  },
  {
    q: '学校成绩能反映孩子的真实潜力吗？',
    a: '不一定。学校成绩主要反映课堂上教过的内容，推理和发现规律等能力在考试中体现较少。因此学校成绩与本测试的结果可能不同，最好两者结合来看。',
  },
  {
    q: '评估是免费的吗？',
    a: '是的，完全免费。没有任何费用或订阅，无需注册即可开始。查看完整报告需要一个免费账户。',
  },
  {
    q: '测试需要多长时间？',
    a: '每个科目约10分钟，全部约30–45分钟。测试会自动保存，孩子可以从上次停下的地方继续。',
  },
  {
    q: '适合哪个年龄段？',
    a: '适合6–17岁的儿童。系统自动为每个年龄段进行校准；问题会适应孩子的水平。',
  },
  {
    q: '报告告诉我什么？',
    a: '报告包括四个领域的估算分数和百分位、最强领域、建议优先练习的领域，以及由AI生成的建议。请不要仅凭这份报告做择校等决定。',
  },
  {
    q: '这个测试与学校考试有何不同？',
    a: '学校考试衡量特定课程的知识。本测试包括语文和数学，也包括语言推理和非语言推理。题目会根据回答变难或变易。',
  },
  {
    q: '孩子的空间IQ高但成绩差——这正常吗？',
    a: '有可能。空间推理在学校成绩中体现得很少。如果差距较大或让您担心，请与孩子的老师沟通。',
  },
  {
    q: '我可以与学校分享结果吗？',
    a: '可以。您可以把报告分享给老师，作为讨论孩子强项和弱项的起点。请说明这是在家完成的参考性测评，并非官方成绩。',
  },
  {
    q: '测试能识别天赋或特殊才能吗？',
    a: '不能。本测试无法判定天赋，也不能诊断阅读障碍、计算障碍或多动症等情况。较高的分数可以作为与学校沟通的理由。正式结论需要由专业人士评估。',
  },
]

const PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${BASE_URL}/zh/haizi-de-qianli#webpage`,
  url: `${BASE_URL}/zh/haizi-de-qianli`,
  name: '孩子的真实认知现状如何？— 免费学业评估',
  description: '通过免费自适应测试，了解孩子在语文、数学和推理方面的表现。共60道题，约30–45分钟，分数为估算值。',
  inLanguage: 'zh',
  isPartOf: { '@type': 'WebSite', '@id': `${BASE_URL}/#website` },
}

const SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${BASE_URL}/zh/haizi-de-qianli#service`,
  name: '儿童认知评估',
  description: '为6–17岁儿童提供的免费自适应评估：语文、数学、语言推理和非语言推理。',
  provider: { '@type': 'Organization', name: 'Eduentry', url: BASE_URL },
  url: `${BASE_URL}/zh/haizi-de-qianli`,
  inLanguage: 'zh',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY', availability: 'https://schema.org/InStock' },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: '首页', item: `${BASE_URL}/zh` },
    { '@type': 'ListItem', position: 2, name: '孩子的潜力', item: `${BASE_URL}/zh/haizi-de-qianli` },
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

const RELATED_POSTS = [
  { href: '/zh/blog/mianfei-xueshu-ceshi-haizi-youshi-ruodian', tag: '评估', title: '免费学术测试：一小时了解孩子的真实认知现状' },
  { href: '/zh/blog/congming-haizi-chengji-cha', tag: '指南', title: '聪明孩子成绩差：家长指南' },
  { href: '/zh/blog/faxian-xueling-haizi-yincang-qianli-jiachang-zhinan', tag: '指南', title: '发现孩子的隐藏潜力：现代家长指南' },
]

export default function HaiziDeQianliPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      <div className="bg-[#0a0a0a] text-white text-center py-2 text-xs font-medium tracking-wide">
        <span className="opacity-60">由</span>{' '}
        <span className="font-semibold">Magenta Networks Pte Ltd</span>
        <span className="opacity-60">（新加坡）提供支持</span>
      </div>

      <section className="bg-gradient-to-b from-[#f5f3ff] to-white pt-20 pb-16 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-xs font-semibold text-indigo-700 uppercase tracking-wider">免费认知评估</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            发现孩子真正的<br />
            <span className="text-indigo-600">认知现状</span>
          </h1>

          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            四个领域共60道题，难度随孩子的回答调整。您会收到一份免费报告，了解孩子的强项和需要练习的地方。分数为估算值。
          </p>

          <Link
            href={REGISTER_URL}
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base px-8 py-4 rounded-xl transition-colors shadow-lg shadow-indigo-200"
          >
            免费评估认知潜力
          </Link>

          <p className="mt-4 text-xs text-gray-500">
            免费 &nbsp;•&nbsp; 无需注册即可开始 &nbsp;•&nbsp; 约30–45分钟
          </p>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-white py-5 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: '📊', label: '自适应题目', sub: '题目反应理论（IRT）' },
            { icon: '🇸🇬', label: 'Magenta Networks', sub: '新加坡注册实体' },
            { icon: '🤖', label: 'Claude AI (Anthropic)', sub: '自适应测试引擎' },
            { icon: '🔒', label: '符合GDPR', sub: '学生数据隐私保护' },
          ].map((b) => (
            <div key={b.label} className="flex flex-col items-center text-center gap-1 p-3">
              <span className="text-2xl">{b.icon}</span>
              <span className="text-xs font-semibold text-gray-900">{b.label}</span>
              <span className="text-[11px] text-gray-500">{b.sub}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">孩子的认知现状如何？</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>测试涵盖四个领域：</strong>语文、数学、语言推理和非语言推理。每个领域给出一个估算分数（平均分为100的量表）和百分位。这并不是与真实学生的排名。
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            学校成绩主要反映课堂上教过的内容。本测试还考察推理能力，因此结果可能与成绩不同。最好两者结合来看。
          </p>
          <Link
            href={REGISTER_URL}
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
          >
            开始免费评估 →
          </Link>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#f9f8ff]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">我们评估什么？</h2>
            <p className="text-gray-500 text-base">四个领域，各有单独的估算分数和百分位。</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {DOMAINS.map((d) => (
              <div key={d.title} className="border border-gray-100 bg-white rounded-2xl p-6 hover:border-indigo-100 hover:shadow-sm transition-all">
                <div className="text-3xl mb-3">{d.icon}</div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{d.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Eduentry的科学基础</h2>
            <p className="text-gray-500 text-base">为什么与普通测试和问卷不同？</p>
          </div>
          <div className="flex flex-col gap-6">
            {SCIENCE_POINTS.map((s) => (
              <div key={s.title} className="bg-[#f9f8ff] rounded-2xl border border-indigo-50 p-6">
                <h3 className="text-base font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-8 leading-relaxed">
            CAT4和NWEA MAP等测试是在大量学生样本上标准化的。Eduentry是一项免费的参考性测评，不能代替这些测试，其分数也不能与它们互换。
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#f9f8ff]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">示例报告：四个领域的表现</h2>
          <p className="text-gray-500 text-base mb-10">测试完成后，家长会收到一份详细报告，显示四个领域的估算分数和百分位。</p>

          <Link href="/zh/yangben-baogao" className="block group">
            <div className="border-2 border-indigo-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:border-indigo-300 transition-all bg-gradient-to-br from-indigo-50 to-white">
              <div className="bg-indigo-600 px-6 py-4 text-left">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-bold text-sm">四个领域的表现</p>
                    <p className="text-indigo-200 text-xs mt-0.5">Eduentry · 认知评估报告</p>
                  </div>
                  <div className="bg-white/20 rounded-lg px-3 py-1">
                    <p className="text-white text-xs font-semibold">PDF</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[
                    { label: '阅读与语言能力', score: '105', pct: '第63百分位' },
                    { label: '数学与数字推理', score: '112', pct: '第79百分位' },
                    { label: '语言推理', score: '118', pct: '第88百分位' },
                    { label: '空间推理', score: '124', pct: '第95百分位' },
                  ].map((item) => (
                    <div key={item.label} className="bg-white border border-gray-100 rounded-xl p-4 text-left shadow-sm">
                      <p className="text-[11px] text-gray-500 mb-1">{item.label}</p>
                      <p className="text-2xl font-extrabold text-indigo-600">{item.score}</p>
                      <p className="text-[11px] font-semibold text-green-600 mt-0.5">{item.pct}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-indigo-50 rounded-xl p-4 text-left">
                  <p className="text-xs font-bold text-indigo-900 mb-1">🏆 最强领域：空间推理</p>
                  <p className="text-xs text-indigo-700 leading-relaxed">示例中的孩子在发现规律和空间推理方面明显高于量表平均水平。</p>
                </div>
                <p className="text-indigo-600 text-sm font-semibold mt-4 group-hover:underline">查看完整示例报告 →</p>
              </div>
            </div>
          </Link>

          <div className="mt-10">
            <Link
              href={REGISTER_URL}
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base px-8 py-4 rounded-xl transition-colors shadow-lg shadow-indigo-200"
            >
              免费评估认知潜力
            </Link>
            <p className="mt-3 text-xs text-gray-500">免费 &nbsp;•&nbsp; 无需注册即可开始 &nbsp;•&nbsp; 约30–45分钟</p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">常见问题</h2>
          <div className="flex flex-col divide-y divide-gray-100">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group py-5">
                <summary className="flex justify-between items-start cursor-pointer list-none gap-4">
                  <span className="text-sm font-semibold text-gray-900 leading-snug">{q}</span>
                  <span className="text-indigo-400 text-lg leading-none mt-0.5 shrink-0 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-[#f9f8ff]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl font-bold text-gray-900 mb-6">相关指南</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {RELATED_POSTS.map((p) => (
              <Link key={p.href} href={p.href} className="border border-gray-100 bg-white rounded-xl p-5 hover:border-indigo-100 transition-colors">
                <div className="text-xs font-semibold text-indigo-600 mb-2">{p.tag}</div>
                <div className="font-semibold text-gray-900 text-sm leading-snug">{p.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#0a0a0a] text-white py-6 px-6 text-center">
        <p className="text-xs text-white/50 mb-1">Magenta Networks Pte Ltd (Singapore)</p>
        <Link href={REGISTER_URL} className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold transition-colors">
          开始免费评估 →
        </Link>
      </div>
    </>
  )
}
