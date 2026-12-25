import type { Metadata } from 'next'
import { METHODOLOGY_LANGUAGES } from '@/lib/page-alternates'
import Link from 'next/link'

const BASE_URL = 'https://eduentry.com'

export const metadata: Metadata = {
  title: '评估方法论：IRT与VIA',
  description: '两参数IRT自适应学业测试与VIA品格优势框架性格评估——针对6–17岁儿童的两种独立方法论。',
  keywords: ['自适应测试方法论', 'IRT项目反应理论', '标准化分数量表', '2PL模型儿童评估'],
  alternates: {
    canonical: `${BASE_URL}/zh/fangfalun`,
    languages: METHODOLOGY_LANGUAGES,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: '评估方法论 — Eduentry如何工作',
    description: '自适应题目、两参数IRT模型与MAP估计：分数如何计算、代表什么、又不能说明什么。',
    url: `${BASE_URL}/zh/fangfalun`,
    locale: 'zh_CN',
    images: [{ url: `${BASE_URL}/zh/fangfalun/opengraph-image`, width: 1200, height: 630, alt: 'Eduentry评估方法论' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '评估方法论 — Eduentry如何工作',
    description: '自适应题目、两参数IRT模型与MAP估计：分数如何计算、代表什么、又不能说明什么。',
    images: [`${BASE_URL}/zh/fangfalun/opengraph-image`],
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: '首页', item: `${BASE_URL}/zh` },
    { '@type': 'ListItem', position: 2, name: '方法论', item: `${BASE_URL}/zh/fangfalun` },
  ],
}

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: '什么是自适应测试？', acceptedAnswer: { '@type': 'Answer', text: '自适应测试是一种根据孩子之前的答题情况实时调整每道题目的技术。与传统的固定题目测试不同，该方法会根据每位学生的实际表现动态调整题目难度。' } },
    { '@type': 'Question', name: '什么是题目反应理论（IRT）？', acceptedAnswer: { '@type': 'Answer', text: '题目反应理论（IRT）是一种测量方法，它把孩子的水平与答对某道题的概率联系起来。Eduentry使用两参数模型，考虑每道题的难度和区分度。' } },
    { '@type': 'Question', name: 'Eduentry的方法论是如何运作的？', acceptedAnswer: { '@type': 'Answer', text: '每当孩子回答一道题，系统会更新对其水平的估计，并调整下一道题的难度。每个科目15道题。结果是估算值，而不是精确测量。' } },
    { '@type': 'Question', name: '测评结果是否与国际标准对标？', acceptedAnswer: { '@type': 'Answer', text: '并非正式对标。报告会给出与英国国家课程、美国年级水平、PISA和IB的粗略比较，但这些不是由官方考试换算而来的分数。分数并非基于全国或国际儿童样本，百分位是根据标准正态曲线估算的。' } },
    { '@type': 'Question', name: '什么是VIA品格优势框架？', acceptedAnswer: { '@type': 'Answer', text: 'VIA品格优势框架由积极心理学先驱马丁·塞利格曼博士和克里斯托弗·彼得森博士开发。该框架识别出24项普世性格特征，归纳于6大核心美德：智慧、勇气、人性、公正、节制与超越。已在不同文化中获得验证，被190多个国家的研究人员使用。' } },
    { '@type': 'Question', name: '为什么性格评估由家长而非孩子填写？', acceptedAnswer: { '@type': 'Answer', text: '儿童的自我认知——尤其是6至13岁——变化迅速且可能前后不一致。家长观察反映了每天陪伴孩子的人的客观视角，能产生更稳定、准确的性格档案。' } },
  ],
}

export default function FangfalunPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-16" lang="zh">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      <nav className="text-sm text-[#6e6e73] mb-8">
        <Link href="/zh" className="hover:text-[#1d1d1f]">首页</Link>
        <span className="mx-2">›</span>
        <span className="text-[#1d1d1f]">方法论</span>
      </nav>

      <div className="mb-10">
        <h1 className="text-5xl sm:text-6xl font-bold text-[#1d1d1f] mb-5 leading-tight tracking-tight">
          Eduentry如何工作
        </h1>
        <p className="text-xl text-[#636366] leading-relaxed max-w-2xl">
          Eduentry采用两种独立方法论：基于<strong className="text-[#1d1d1f]">题目反应理论</strong>的自适应评估测量学业能力；基于<strong className="text-[#1d1d1f]">VIA品格优势框架</strong>的家长观察问卷评估性格特征。两者各回答不同的问题。
        </p>
      </div>

      {/* Methodology switcher cards */}
      <div className="grid sm:grid-cols-2 gap-4 mb-14">
        <div className="rounded-2xl border-2 border-[#4F46E5] bg-[#eef2ff] p-6">
          <p className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider mb-2">方法论 1</p>
          <h2 className="text-lg font-bold text-[#1d1d1f] mb-2">IRT学业评估</h2>
          <p className="text-sm text-[#636366] leading-relaxed">通过自适应题目与2PL IRT得出的学业估算分数，采用平均分100、标准差15的量表。</p>
        </div>
        <div className="rounded-2xl border-2 border-violet-300 bg-violet-50 p-6">
          <p className="text-xs font-bold text-violet-600 uppercase tracking-wider mb-2">方法论 2</p>
          <h2 className="text-lg font-bold text-[#1d1d1f] mb-2">VIA品格优势评估</h2>
          <p className="text-sm text-[#636366] leading-relaxed">通过家长观察问卷对24项普世性格特征进行画像——输出优势排名而非单一分数。</p>
        </div>
      </div>

      <div className="space-y-16">

        {/* ── METHODOLOGY 1 ── */}
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider bg-[#eef2ff] border border-[#c7d2fe] rounded-full px-3 py-1">方法论 1 — IRT学业评估</span>
        </div>

        <section>
          <h2 className="text-3xl font-bold text-[#1d1d1f] mb-5 tracking-tight">自适应测试：核心原理</h2>
          <p className="text-[#636366] leading-relaxed mb-4">
            传统测试对所有学生使用相同的题目。自适应测试会根据每位学生的表现实时调整题目选择——答对则下一题更难，答错则下一题更容易。
          </p>
          <p className="text-[#636366] leading-relaxed">
            这样孩子可以少花时间在过于简单或过于困难的题目上。不过，每个科目15道题得出的仍是估算值，而不是精确测量。
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-[#1d1d1f] mb-5 tracking-tight">两参数逻辑模型（2PL IRT）</h2>
          <p className="text-[#636366] leading-relaxed mb-4">
            Eduentry使用两参数逻辑模型（2PL），这是项目反应理论（IRT）的一种形式，在教育测量中广泛使用。难度和区分度的数值由我们根据10个难度等级设定，并非根据大量学生的作答计算得出。
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            {[
              { title: '难度参数（b）', desc: '反映题目难易程度的数值。较难的题目有助于区分高水平学生，较易的题目对了解基础较弱的学生更有用。' },
              { title: '区分度参数（a）', desc: '反映题目区分不同水平学生的能力的数值。' },
              { title: 'Fisher信息量', desc: '系统用Fisher信息量选择下一道题的难度，即在当前水平估计附近最有参考价值的难度。' },
              { title: '能力估计更新', desc: '每次作答后，系统更新对学生水平（θ）的估计。答题越多，估计通常越稳定。' },
            ].map(({ title, desc }) => (
              <div key={title} className="bg-[#f5f5f7] rounded-3xl p-6 border border-[#d2d2d7]">
                <h3 className="font-bold text-[#1d1d1f] mb-2 text-sm">{title}</h3>
                <p className="text-xs text-[#636366] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-[#1d1d1f] mb-5 tracking-tight">标准化量表</h2>
          <p className="text-[#636366] leading-relaxed mb-6">
            分数采用平均分100、标准差15的量表，范围为70至130：
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
            {[
              { range: '70–84',   label: '需要帮助',  color: '#EF4444', bg: '#fef2f2' },
              { range: '85–94',   label: '低于平均',  color: '#F97316', bg: '#fff7ed' },
              { range: '95–109',  label: '平均水平',  color: '#EAB308', bg: '#fefce8' },
              { range: '110–119', label: '高于平均',  color: '#22C55E', bg: '#f0fdf4' },
              { range: '120–130', label: '卓越表现',  color: '#3B82F6', bg: '#eff6ff' },
            ].map(({ range, label, color, bg }) => (
              <div key={range} className="rounded-2xl p-3 text-center" style={{ background: bg }}>
                <div className="text-sm font-bold" style={{ color }}>{range}</div>
                <div className="text-xs text-[#636366] mt-0.5">{label}</div>
              </div>
            ))}
          </div>
          <p className="text-sm text-[#636366]">
            CAT4等测试也使用平均分为100的量表，但这并不意味着分数可以互换。Eduentry的分数并非基于全国儿童样本，百分位根据标准正态曲线估算。
          </p>
          <p className="text-sm text-[#636366] mt-3">
            想看看这些分数在实际报告中如何呈现？{' '}
            <Link href="/zh/yangben-baogao" className="text-[#4F46E5] hover:underline font-medium">查看报告样本 →</Link>
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-[#1d1d1f] mb-5 tracking-tight">与其他教育体系的粗略比较</h2>
          <p className="text-[#636366] leading-relaxed mb-4">
            报告会根据总分所在区间，为四个教育体系各附一条简短说明。这些说明仅供参考，不是由官方考试换算而来的结果。
          </p>
          <ul className="space-y-3">
            {[
              { framework: '英国国家课程', desc: '该分数区间与同龄人预期水平相比可能意味着什么。它不是教师的正式评估，也不是11+成绩。' },
              { framework: 'PISA能力等级', desc: 'PISA测试的是15岁学生的样本，不会给每个孩子单独打分，因此报告中的说明只是粗略比较。' },
              { framework: '美国年级水平', desc: '该分数区间与年级水平相比可能意味着什么。并非基于州考试或NWEA MAP成绩。' },
              { framework: 'IB课程', desc: '关于IB课程的大致参考，不能代替学校的录取决定。' },
            ].map(({ framework, desc }) => (
              <li key={framework} className="flex items-start gap-3">
                <svg className="w-4 h-4 text-[#4F46E5] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-[#636366] text-sm"><strong className="text-[#1d1d1f]">{framework}：</strong>{desc}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 评估科目 */}
        <section>
          <h2 className="text-3xl font-bold text-[#1d1d1f] mb-5 tracking-tight">评估科目</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: '语文', icon: '📚', detail: '阅读理解、语法、词汇、拼写及书面语言规范。' },
              { name: '数学', icon: '🔢', detail: '算术、代数、几何、统计及数学解题。' },
              { name: '语言推理', icon: '💬', detail: '词语类比、分类、逻辑系列及基于语言的问题解决。' },
              { name: '非语言推理', icon: '🔷', detail: '图形规律识别、空间推理、矩阵填充及视觉逻辑。' },
            ].map(({ name, icon, detail }) => (
              <div key={name} className="bg-[#f5f5f7] rounded-2xl border border-[#d2d2d7] p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{icon}</span>
                  <h3 className="font-semibold text-[#1d1d1f]">{name}</h3>
                </div>
                <p className="text-sm text-[#636366] leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── METHODOLOGY 2 ── */}
        <div className="flex items-center gap-3 pt-4">
          <span className="text-xs font-bold text-violet-600 uppercase tracking-wider bg-violet-50 border border-violet-200 rounded-full px-3 py-1">方法论 2 — VIA品格优势评估</span>
        </div>

        {/* 性格评估方法论 */}
        <section>
          <h2 className="text-3xl font-bold text-[#1d1d1f] mb-5 tracking-tight">性格评估方法论</h2>
          <p className="text-[#636366] leading-relaxed mb-4">
            性格优势评估采用与IRT学业评估截然不同的方法。它不是测量知识和推理能力，而是通过<strong className="text-[#1d1d1f]">家长观察问卷</strong>来量化孩子的性格特征——由每天陪伴孩子的成年人填写。
          </p>

          <h3 className="text-xl font-bold text-[#1d1d1f] mb-3 mt-6">VIA品格优势框架</h3>
          <p className="text-[#636366] leading-relaxed mb-4">
            评估基于VIA品格优势框架，由积极心理学先驱马丁·塞利格曼博士和克里斯托弗·彼得森博士开发。该框架识别出24项普世性格特征，归纳于6大核心美德：智慧、勇气、人性、公正、节制与超越。已在不同文化中获得验证，被190多个国家的研究人员使用。
          </p>

          <h3 className="text-xl font-bold text-[#1d1d1f] mb-3 mt-6">家长评定问卷设计</h3>
          <p className="text-[#636366] leading-relaxed mb-4">
            家长完成一份简短的观察问卷，对每天在孩子身上看到的行为进行1至5星评分。孩子不直接参与。这一设计是有意为之：儿童的自我认知变化迅速，而家长的观察能提供更稳定、准确的基准——尤其适用于6至13岁儿童。
          </p>
          <p className="text-[#636366] leading-relaxed mb-4">
            问题根据孩子的发展阶段进行校准。四个年龄层次确保词汇量和评估特征与各阶段性格发展规律相匹配：
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            {([
              { tier: '初级', age: '6–9岁', traits: '12项特征', questions: '24题', color: 'bg-blue-50 border-blue-200 text-blue-700' },
              { tier: '中级', age: '10–13岁', traits: '15项特征', questions: '30题', color: 'bg-green-50 border-green-200 text-green-700' },
              { tier: '青少年', age: '14–17岁', traits: '20项特征', questions: '40题', color: 'bg-purple-50 border-purple-200 text-purple-700' },
              { tier: '青年', age: '18–20岁', traits: '全部24项', questions: '48题', color: 'bg-orange-50 border-orange-200 text-orange-700' },
            ] as const).map((t) => (
              <div key={t.tier} className={`rounded-xl border p-3 text-center ${t.color}`}>
                <p className="font-bold text-sm mb-0.5">{t.tier}</p>
                <p className="text-xs opacity-80">{t.age}</p>
                <p className="text-xs mt-1">{t.traits}</p>
                <p className="text-xs">{t.questions}</p>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-bold text-[#1d1d1f] mb-3 mt-6">报告产出内容</h3>
          <p className="text-[#636366] leading-relaxed mb-4">
            与学业评估不同，性格报告不产生单一标准化分数。它将特征相互排名并生成：
          </p>
          <ul className="space-y-3 mb-4">
            {([
              { title: '前3项标志性优势', desc: '孩子得分最高的特征，代表其天然的卓越领域。' },
              { title: '2个成长领域', desc: '最具发展潜力的特征，以建设性方式呈现，而非聚焦于不足。' },
              { title: 'AI生成练习计划', desc: '针对孩子独特优势档案量身定制的实用活动，可在家中进行。' },
            ] as const).map(({ title, desc }) => (
              <li key={title} className="flex items-start gap-3">
                <svg className="w-4 h-4 text-[#4F46E5] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-[#636366] text-sm"><strong className="text-[#1d1d1f]">{title}：</strong>{desc}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-[#636366]">
            想了解孩子的性格档案是什么样的？{' '}
            <Link href="/zh/xingge-pinggu" className="text-[#4F46E5] hover:underline font-medium">开始免费性格评估 →</Link>
          </p>
        </section>

        {/* 透明度 */}
        <section>
          <h2 className="text-3xl font-bold text-[#1d1d1f] mb-5 tracking-tight">透明度</h2>
          <div className="space-y-4">
            <p className="text-[#636366] leading-relaxed">
              Eduentry是一项免费的参考性测评，帮助您了解孩子的强项以及需要练习的地方。
            </p>
            <p className="text-[#636366] leading-relaxed">
              分数是估算值。它基于每科15道题，而不是全国儿童样本；如果孩子疲倦或分心，分数也可能变化。题目由AI生成。
            </p>
            <p className="text-[#636366] leading-relaxed">
              Eduentry不能代替CAT4、GL Assessment或WISC，其分数也不能与这些测试的分数互换。它不是智商测试，也不能诊断学习困难。在做重要决定之前，请咨询学校或专业人士。
            </p>
          </div>
        </section>

      </div>

      <div className="mt-20 border-t border-[#d2d2d7] pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-semibold text-[#1d1d1f] mb-1">准备开始评估了吗？</p>
          <p className="text-sm text-[#636366]">免费 · 约30–45分钟 · 无需注册</p>
        </div>
        <Link href="/zh/auth/register" className="bg-[#4F46E5] text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-[#4338CA] transition-colors shrink-0">
          开始免费评估 →
        </Link>
      </div>
    </main>
  )
}
