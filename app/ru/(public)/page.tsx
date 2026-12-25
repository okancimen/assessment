import type { Metadata } from 'next'
import HomePage from '@/components/landing/HomePage'
import { BLOG_POSTS_RU } from '@/app/blog/posts-ru'

const BASE_URL = 'https://eduentry.com'

export const metadata: Metadata = {
  title: { absolute: 'Бесплатная оценка знаний и личности детей | Eduentry' },
  description:
    'Бесплатные оценки: международное академическое сравнение (6–17 лет), сильные стороны характера VIA (6–20 лет) и готовность к стажировке (от 14 лет).',
  keywords: [
    'бесплатная академическая оценка дети',
    'международный бенчмаркинг дети Великобритания',
    'стандартизированный балл процентиль',
    'адаптивная оценка PISA GCSE',
    'подготовка к 11+ бесплатный тест',
    'академический бенчмаркинг 6 17 лет',
    'оценка готовности к стажировке школьники',
    'тест способностей для стажировки',
    'профориентационная оценка ученик',
    'бесплатный тест для детей',
    'вербальное невербальное мышление тест',
    'бесплатная оценка личности ребёнка',
    'тест сильных сторон характера VIA дети',
    'бесплатный тест личности для детей',
    'позитивная психология оценка детей',
    'сильные стороны ребёнка тест бесплатно',
  ],
  alternates: {
    canonical: `${BASE_URL}/ru`,
    languages: { ru: `${BASE_URL}/ru`, tr: `${BASE_URL}/tr`, es: `${BASE_URL}/es`, 'en-GB': BASE_URL, fr: `${BASE_URL}/fr`, ar: `${BASE_URL}/ar`, zh: `${BASE_URL}/zh`, 'x-default': BASE_URL },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    url: `${BASE_URL}/ru`,
    siteName: 'Eduentry',
    title: 'Eduentry — Платформа академической оценки, оценки личности и стажировки',
    description: 'Бесплатные адаптивные оценки на основе той же науки, что PISA, GCSE и SAT. Академический бенчмаркинг для детей 6–17 лет, оценка личности и сильных сторон VIA для детей 6–20 лет, и оценка стажировки для учеников от 14 лет.',
    locale: 'ru_RU',
    images: [{ url: `${BASE_URL}/ru/opengraph-image`, width: 1200, height: 630, alt: 'Eduentry — Платформа академической оценки, оценки личности и стажировки' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eduentry — Платформа академической оценки, оценки личности и стажировки',
    description: 'Бесплатные адаптивные оценки на основе той же науки, что PISA, GCSE и SAT. Академический бенчмаркинг для детей 6–17 лет, оценка личности и сильных сторон VIA для детей 6–20 лет, и оценка стажировки для учеников от 14 лет.',
    images: [`${BASE_URL}/ru/opengraph-image`],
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

const ACADEMIC_PROGRAM_SCHEMA_RU = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'Адаптивная академическая оценка — от 6 до 17 лет',
  description: 'Бесплатная адаптивная оценка по русскому языку, математике, вербальному и невербальному мышлению с международным сравнением по стандартам UK, США, PISA и IB.',
  url: 'https://eduentry.com/ru',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: 'Академический отчёт об оценке', credentialCategory: 'certificate' },
  timeToComplete: 'PT90M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'RUB', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'Предварительные требования отсутствуют',
  hasCourse: [
    { '@type': 'Course', name: 'Русский язык', description: 'Понимание текста, грамматика, лексика — 15 адаптивных вопросов' },
    { '@type': 'Course', name: 'Математика', description: 'Арифметика, алгебра, геометрия, решение задач — 15 адаптивных вопросов' },
    { '@type': 'Course', name: 'Вербальное мышление', description: 'Аналогии, классификации, последовательности — 15 адаптивных вопросов' },
    { '@type': 'Course', name: 'Невербальное мышление', description: 'Паттерны, пространственное мышление, матрицы — 15 адаптивных вопросов' },
  ],
}

const INTERNSHIP_PROGRAM_SCHEMA_RU = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'Оценка готовности к стажировке',
  description: 'Адаптивная оценка из 34 вопросов для школьников от 14 лет — измеряет общие способности, знания предметной области и профессиональные навыки в сферах технологий, бизнеса, аналитики данных и цифрового маркетинга.',
  url: 'https://eduentry.ai/ru',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: 'Отчёт о готовности к стажировке', credentialCategory: 'certificate' },
  timeToComplete: 'PT20M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'RUB', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'Предварительные требования отсутствуют',
  hasCourse: [
    { '@type': 'Course', name: 'Технологии', description: 'Способности, знания и навыки для стажировок в сфере технологий и программного обеспечения' },
    { '@type': 'Course', name: 'Бизнес', description: 'Способности, знания и навыки для стажировок в сфере бизнеса и финансов' },
    { '@type': 'Course', name: 'Аналитика данных', description: 'Способности, знания и навыки для стажировок в сфере аналитики данных' },
    { '@type': 'Course', name: 'Цифровой маркетинг', description: 'Способности, знания и навыки для стажировок в сфере цифрового маркетинга' },
  ],
}

const SOFTWARE_SCHEMA_RU = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Eduentry',
  url: 'https://eduentry.com',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web Browser',
  description: 'Бесплатные адаптивные оценки на базе ИИ для учащихся от 6 лет — академическая оценка, оценка личности и сильных сторон VIA, оценка готовности к стажировке.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', description: 'Бесплатно — без подписки' },
}

const PERSONALITY_PROGRAM_SCHEMA_RU = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'Оценка личности и сильных сторон характера — 6–20 лет',
  description: 'Бесплатный опросник для родителей на основе методики VIA «Сильные стороны характера». Определяет 24 черты характера в 6 добродетелях и создаёт персонализированный отчёт с рекомендациями ИИ.',
  url: 'https://eduentry.com/ru/otsenka-lichnosti',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: 'Отчёт о сильных сторонах характера', credentialCategory: 'certificate' },
  timeToComplete: 'PT15M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'RUB', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'Предварительных требований нет — заполняется родителем от имени ребёнка',
  hasCourse: [
    { '@type': 'Course', name: 'Мудрость', description: 'Любопытство, Творчество, Любовь к учёбе, Перспектива, Суждение' },
    { '@type': 'Course', name: 'Смелость', description: 'Храбрость, Настойчивость, Честность, Жизнерадостность' },
    { '@type': 'Course', name: 'Человечность', description: 'Любовь, Доброта, Социальный интеллект' },
    { '@type': 'Course', name: 'Справедливость', description: 'Командная работа, Справедливость, Лидерство' },
    { '@type': 'Course', name: 'Умеренность', description: 'Прощение, Скромность, Благоразумие, Самоконтроль' },
    { '@type': 'Course', name: 'Трансцендентность', description: 'Благодарность, Надежда, Юмор, Ценность красоты, Духовность' },
  ],
}

export default function RussianHomePage() {
  const posts = BLOG_POSTS_RU.slice(0, 3).map((p) => ({ slug: p.slug, title: p.shortTitle }))
  return (
    <main className="min-h-screen bg-white" lang="ru">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_SCHEMA_RU) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ACADEMIC_PROGRAM_SCHEMA_RU) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(INTERNSHIP_PROGRAM_SCHEMA_RU) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSONALITY_PROGRAM_SCHEMA_RU) }} />
      <HomePage locale="ru" posts={posts} />
    </main>
  )
}
