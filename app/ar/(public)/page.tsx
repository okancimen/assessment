import type { Metadata } from 'next'
import HomePage from '@/components/landing/HomePage'
import { BLOG_POSTS_AR } from '@/app/blog/posts-ar'

const BASE_URL = 'https://eduentry.com'

export const metadata: Metadata = {
  title: 'منصة التقييم الأكاديمي والشخصية واستعداد التدريب',
  description:
    'تقييمات تكيفية مجانية: مقارنة أكاديمية دولية للأعمار 6–17، وتقييم الشخصية ونقاط القوة VIA للأعمار 6–20، وتقييم استعداد التدريب من 14 عاماً.',
  keywords: [
    'تقييم أكاديمي مجاني أطفال',
    'مرجع دولي أطفال الإمارات',
    'درجة معيارية مئيني',
    'تقييم تكيفي PISA GCSE',
    'اختبار CAT4 الإمارات',
    'مرجع أكاديمي 6 17 سنة',
    'تقييم استعداد التدريب الثانوي',
    'اختبار قدرات تدريب ثانوي',
    'تقييم التوجيه المهني طلاب',
    'اختبار مجاني تقييم أطفال',
    'تفكير لفظي غير لفظي اختبار',
    'تقييم شخصية الطفل مجاني',
    'اختبار نقاط القوة VIA للأطفال',
    'اختبار شخصية مجاني للأطفال',
    'علم النفس الإيجابي تقييم الأطفال',
    'نقاط قوة الطفل مجاناً',
  ],
  alternates: {
    canonical: `${BASE_URL}/ar`,
    languages: { ar: `${BASE_URL}/ar`, 'en-GB': BASE_URL, tr: `${BASE_URL}/tr`, es: `${BASE_URL}/es`, fr: `${BASE_URL}/fr`, ru: `${BASE_URL}/ru`, zh: `${BASE_URL}/zh`, 'x-default': BASE_URL },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    url: `${BASE_URL}/ar`,
    siteName: 'Eduentry',
    title: 'Eduentry — منصة التقييم الأكاديمي والشخصية واستعداد التدريب',
    description: 'تقييمات تكيفية مجانية مبنية على نفس العلم المستخدم في PISA وGCSE وSAT. مقارنة أكاديمية للأعمار 6-17، وتقييم الشخصية ونقاط القوة VIA للأعمار 6-20، وتقييم التدريب للطلاب فوق 14 عاماً.',
    locale: 'ar_AE',
    images: [{ url: `${BASE_URL}/ar/opengraph-image`, width: 1200, height: 630, alt: 'Eduentry — منصة التقييم الأكاديمي والشخصية واستعداد التدريب' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eduentry — منصة التقييم الأكاديمي والشخصية واستعداد التدريب',
    description: 'تقييمات تكيفية مجانية مبنية على نفس العلم المستخدم في PISA وGCSE وSAT. مقارنة أكاديمية للأعمار 6-17، وتقييم الشخصية ونقاط القوة VIA للأعمار 6-20، وتقييم التدريب للطلاب فوق 14 عاماً.',
    images: [`${BASE_URL}/ar/opengraph-image`],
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

const ACADEMIC_PROGRAM_SCHEMA_AR = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'التقييم الأكاديمي التكيفي — من 6 إلى 17 سنة',
  description: 'تقييم تكيفي مجاني في اللغة العربية والرياضيات والتفكير اللفظي وغير اللفظي مقارنةً بمعايير المملكة المتحدة والولايات المتحدة وPISA وIB.',
  url: 'https://eduentry.com/ar',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: 'تقرير التقييم الأكاديمي', credentialCategory: 'certificate' },
  timeToComplete: 'PT90M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'AED', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'لا توجد متطلبات مسبقة',
  hasCourse: [
    { '@type': 'Course', name: 'اللغة العربية', description: 'الفهم القرائي والقواعد والمفردات — 15 سؤالاً تكيفياً' },
    { '@type': 'Course', name: 'الرياضيات', description: 'الحساب والجبر والهندسة وحل المسائل — 15 سؤالاً تكيفياً' },
    { '@type': 'Course', name: 'التفكير اللفظي', description: 'القياسات والتصنيفات والتسلسلات — 15 سؤالاً تكيفياً' },
    { '@type': 'Course', name: 'التفكير غير اللفظي', description: 'الأنماط والتفكير المكاني والمصفوفات — 15 سؤالاً تكيفياً' },
  ],
}

const INTERNSHIP_PROGRAM_SCHEMA_AR = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'تقييم الاستعداد للتدريب',
  description: 'تقييم تكيفي من 34 سؤالاً لطلاب الثانوية فوق 14 عاماً — يقيس الاستعداد العام والمعرفة المتخصصة والمهارات المهنية في مجالات التكنولوجيا والأعمال وتحليل البيانات والتسويق الرقمي.',
  url: 'https://eduentry.ai/ar',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: 'تقرير الاستعداد للتدريب', credentialCategory: 'certificate' },
  timeToComplete: 'PT20M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'AED', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'لا توجد متطلبات مسبقة',
  hasCourse: [
    { '@type': 'Course', name: 'التكنولوجيا', description: 'الاستعداد والمعرفة والمهارات لفرص التدريب في التكنولوجيا والبرمجيات' },
    { '@type': 'Course', name: 'الأعمال', description: 'الاستعداد والمعرفة والمهارات لفرص التدريب في الأعمال والمالية' },
    { '@type': 'Course', name: 'تحليل البيانات', description: 'الاستعداد والمعرفة والمهارات لفرص التدريب في تحليل البيانات' },
    { '@type': 'Course', name: 'التسويق الرقمي', description: 'الاستعداد والمعرفة والمهارات لفرص التدريب في التسويق الرقمي' },
  ],
}

const SOFTWARE_SCHEMA_AR = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Eduentry',
  url: 'https://eduentry.com',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web Browser',
  description: 'تقييمات تكيفية مجانية مدعومة بالذكاء الاصطناعي للطلاب من عمر 6 سنوات فأكثر — تشمل التقييم الأكاديمي وتقييم الشخصية ونقاط القوة VIA وتقييم استعداد التدريب.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', description: 'مجاني — لا يتطلب اشتراكاً' },
}

const PERSONALITY_PROGRAM_SCHEMA_AR = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'تقييم الشخصية ونقاط القوة — 6 إلى 20 سنة',
  description: 'استبيان مجاني يُقيّمه الوالدان بناءً على إطار نقاط القوة VIA. يحدد 24 سمة شخصية عبر 6 فضائل ويُنشئ تقريراً مخصصاً بالذكاء الاصطناعي.',
  url: 'https://eduentry.com/ar/taqyim-al-shakhsiya',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: 'تقرير نقاط القوة', credentialCategory: 'certificate' },
  timeToComplete: 'PT15M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'لا توجد متطلبات مسبقة — يُكمله الوالدان نيابةً عن الطفل',
  hasCourse: [
    { '@type': 'Course', name: 'الحكمة', description: 'الفضول، الإبداع، حب التعلم، المنظور، الحكم' },
    { '@type': 'Course', name: 'الشجاعة', description: 'الشجاعة، المثابرة، الصدق، الحيوية' },
    { '@type': 'Course', name: 'الإنسانية', description: 'الحب، اللطف، الذكاء الاجتماعي' },
    { '@type': 'Course', name: 'العدالة', description: 'العمل الجماعي، الإنصاف، القيادة' },
    { '@type': 'Course', name: 'الاعتدال', description: 'العفو، التواضع، الحكمة، ضبط النفس' },
    { '@type': 'Course', name: 'التسامي', description: 'الامتنان، الأمل، الفكاهة، تقدير الجمال، الروحانية' },
  ],
}

export default function ArabicHomePage() {
  const posts = BLOG_POSTS_AR.slice(0, 3).map((p) => ({ slug: p.slug, title: p.shortTitle }))
  return (
    <main className="min-h-screen bg-white" lang="ar">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_SCHEMA_AR) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ACADEMIC_PROGRAM_SCHEMA_AR) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(INTERNSHIP_PROGRAM_SCHEMA_AR) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSONALITY_PROGRAM_SCHEMA_AR) }} />
      <HomePage locale="ar" posts={posts} />
    </main>
  )
}
