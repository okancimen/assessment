import type { Metadata } from 'next'
import HomePage from '@/components/landing/HomePage'
import { BLOG_POSTS_ZH } from '@/app/blog/posts-zh'

const BASE_URL = 'https://eduentry.com'

export const metadata: Metadata = {
  title: '学术评估、性格评估与实习准备平台',
  description:
    '面向各学习阶段学生的免费自适应评估——为6–17岁儿童提供国际学术基准比较，为6–20岁儿童提供VIA性格优势评估，为14岁以上高中生提供实习准备测评。',
  keywords: [
    '免费儿童学术评估',
    '国际学术基准英国',
    '标准化分数百分位',
    '自适应评估PISA',
    '11+备考免费测试',
    '6至17岁学业评估',
    '实习准备评估高中生',
    '职业能力测试',
    '免费学生测试',
    '语言推理非语言推理测试',
    '免费儿童性格评估',
    'VIA品格优势测试儿童',
    '免费儿童性格测试',
    '积极心理学儿童评估',
    '儿童优势与成长领域测试',
  ],
  alternates: {
    canonical: `${BASE_URL}/zh`,
    languages: {
      zh: `${BASE_URL}/zh`,
      tr: `${BASE_URL}/tr`,
      es: `${BASE_URL}/es`,
      'en-GB': BASE_URL,
      fr: `${BASE_URL}/fr`,
      ar: `${BASE_URL}/ar`,
      ru: `${BASE_URL}/ru`,
      'x-default': BASE_URL,
    },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    url: `${BASE_URL}/zh`,
    siteName: 'Eduentry',
    title: 'Eduentry — 学术评估、性格评估与实习准备平台',
    description: '基于与PISA、GCSE和SAT相同科学的免费自适应评估。面向6–17岁儿童的学术基准测评、6–20岁儿童的VIA性格优势评估，以及14岁以上学生的实习准备评估。',
    locale: 'zh_CN',
    images: [{ url: `${BASE_URL}/zh/opengraph-image`, width: 1200, height: 630, alt: 'Eduentry — 学术评估、性格评估与实习准备平台' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eduentry — 学术评估、性格评估与实习准备平台',
    description: '基于与PISA、GCSE和SAT相同科学的免费自适应评估。面向6–17岁儿童的学术基准测评、6–20岁儿童的VIA性格优势评估，以及14岁以上学生的实习准备评估。',
    images: [`${BASE_URL}/zh/opengraph-image`],
  },
}

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://eduentry.com/#website',
  name: 'Eduentry',
  url: 'https://eduentry.com',
  publisher: { '@id': 'https://eduentry.com/#organization' },
  potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: 'https://eduentry.com/search?q={search_term_string}' }, 'query-input': 'required name=search_term_string' },
}

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://eduentry.com/#organization',
  name: 'Eduentry',
  url: 'https://eduentry.com',
  logo: { '@type': 'ImageObject', url: 'https://eduentry.com/logo.png', width: 200, height: 60 },
  foundingDate: '2026',
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: 'support@eduentry.com' },
}

const ACADEMIC_PROGRAM_SCHEMA_ZH = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: '自适应学术评估 — 6至17岁',
  description: '免费自适应评估，涵盖语文、数学、语言推理和非语言推理，与英国、美国、PISA和IB标准进行国际对标。',
  url: 'https://eduentry.com/zh',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: '学术评估报告', credentialCategory: 'certificate' },
  timeToComplete: 'PT90M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY', availability: 'https://schema.org/InStock' },
  programPrerequisites: '无需任何前提条件',
  hasCourse: [
    { '@type': 'Course', name: '语文', description: '阅读理解、语法、词汇 — 15道自适应题目' },
    { '@type': 'Course', name: '数学', description: '算术、代数、几何、解题 — 15道自适应题目' },
    { '@type': 'Course', name: '语言推理', description: '类比、分类、序列 — 15道自适应题目' },
    { '@type': 'Course', name: '非语言推理', description: '图案、空间推理、矩阵 — 15道自适应题目' },
  ],
}

const INTERNSHIP_PROGRAM_SCHEMA_ZH = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: '实习准备评估',
  description: '针对14岁以上高中生的34题自适应评估 — 测量科技、商业、数据分析和数字营销方向的综合能力、专业知识和职场技能。',
  url: 'https://eduentry.ai/zh',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: '实习准备报告', credentialCategory: 'certificate' },
  timeToComplete: 'PT20M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY', availability: 'https://schema.org/InStock' },
  programPrerequisites: '无需任何前提条件',
  hasCourse: [
    { '@type': 'Course', name: '科技', description: '科技与软件实习所需的能力、知识与职场技能' },
    { '@type': 'Course', name: '商业', description: '商业与金融实习所需的能力、知识与职场技能' },
    { '@type': 'Course', name: '数据分析', description: '数据分析实习所需的能力、知识与职场技能' },
    { '@type': 'Course', name: '数字营销', description: '数字营销实习所需的能力、知识与职场技能' },
  ],
}

const SOFTWARE_SCHEMA_ZH = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Eduentry',
  url: 'https://eduentry.com',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web Browser',
  description: '免费AI自适应评估平台，适合6岁及以上学生——涵盖学术评估、VIA性格优势评估和实习准备评估。',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', description: '免费 — 无需订阅' },
}

const PERSONALITY_PROGRAM_SCHEMA_ZH = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: '性格与品格优势评估 — 6至20岁',
  description: '基于VIA品格优势框架的免费家长评估问卷。识别6大美德下的24项品格特质，生成个性化AI成长报告。',
  url: 'https://eduentry.com/zh/xingge-pinggu',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: '品格优势报告', credentialCategory: 'certificate' },
  timeToComplete: 'PT15M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY', availability: 'https://schema.org/InStock' },
  programPrerequisites: '无需任何前提条件 — 由家长代为填写',
  hasCourse: [
    { '@type': 'Course', name: '智慧', description: '好奇心、创造力、热爱学习、洞察力、判断力' },
    { '@type': 'Course', name: '勇气', description: '勇敢、坚韧、诚实、活力' },
    { '@type': 'Course', name: '仁爱', description: '爱、善良、社交智慧' },
    { '@type': 'Course', name: '公正', description: '团队合作、公平、领导力' },
    { '@type': 'Course', name: '节制', description: '宽恕、谦逊、审慎、自我调节' },
    { '@type': 'Course', name: '超越', description: '感恩、希望、幽默、欣赏美、精神性' },
  ],
}

export default function ChineseHomePage() {
  const posts = BLOG_POSTS_ZH.slice(0, 3).map((p) => ({ slug: p.slug, title: p.shortTitle }))
  return (
    <main className="min-h-screen bg-white" lang="zh">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_SCHEMA_ZH) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ACADEMIC_PROGRAM_SCHEMA_ZH) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(INTERNSHIP_PROGRAM_SCHEMA_ZH) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSONALITY_PROGRAM_SCHEMA_ZH) }} />
      <HomePage locale="zh" posts={posts} />
    </main>
  )
}
