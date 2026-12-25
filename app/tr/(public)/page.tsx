import type { Metadata } from 'next'
import HomePage from '@/components/landing/HomePage'
import { BLOG_POSTS_TR } from '@/app/blog/posts-tr'

const BASE_URL = 'https://eduentry.com'

export const metadata: Metadata = {
  title: 'Akademik, Kişilik ve Staj Değerlendirme Platformu',
  description:
    'Ücretsiz değerlendirmeler: uluslararası akademik kıyaslama (6–17 yaş), VIA karakter güçleri (6–20 yaş) ve lise öğrencileri için staj değerlendirmesi.',
  keywords: [
    'ücretsiz akademik değerlendirme çocuklar',
    'uluslararası kıyaslama çocuklar İngiltere',
    'standartlaştırılmış puan yüzdelik dilim',
    'uyarlanabilir değerlendirme PISA GCSE',
    '11+ hazırlık ücretsiz test',
    'akademik kıyaslama 6 17 yaş',
    'lise stajı',
    'lise staj değerlendirmesi hazırlık',
    'staj başvurusu lise',
    'yaz stajı lise öğrencisi',
    'staj nasıl bulunur',
    'staj yetenek testi lise',
    'kariyer rehberliği değerlendirme öğrenci',
    'ücretsiz çocuk değerlendirme testi',
    'sözel sözel olmayan akıl yürütme test',
    'çocuk kişilik değerlendirmesi ücretsiz',
    'VIA karakter güçleri testi çocuklar',
    'ücretsiz çocuk karakter güçleri testi',
    'pozitif psikoloji çocuk değerlendirmesi',
    'çocuk güçlü ve zayıf yönleri testi',
  ],
  alternates: {
    canonical: `${BASE_URL}/tr`,
    languages: { tr: `${BASE_URL}/tr`, es: `${BASE_URL}/es`, 'en-GB': BASE_URL, fr: `${BASE_URL}/fr`, ar: `${BASE_URL}/ar`, ru: `${BASE_URL}/ru`, zh: `${BASE_URL}/zh`, 'x-default': BASE_URL },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    url: `${BASE_URL}/tr`,
    siteName: 'Eduentry',
    title: 'Eduentry — Akademik, Kişilik ve Staj Değerlendirme Platformu',
    description: 'Ücretsiz değerlendirmeler — akademik kıyaslama (6–17 yaş), VIA karakter güçleri kişilik değerlendirmesi (6–20 yaş) ve staj hazırlığı (14+ yaş). Yapay zeka destekli raporlar, ücretsiz.',
    locale: 'tr_TR',
    images: [{ url: `${BASE_URL}/tr/opengraph-image`, width: 1200, height: 630, alt: 'Eduentry — Akademik, Kişilik ve Staj Değerlendirme Platformu' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eduentry — Akademik, Kişilik ve Staj Değerlendirme Platformu',
    description: 'Ücretsiz değerlendirmeler — akademik kıyaslama (6–17 yaş), VIA karakter güçleri kişilik değerlendirmesi (6–20 yaş) ve staj hazırlığı (14+ yaş). Yapay zeka destekli raporlar, ücretsiz.',
    images: [`${BASE_URL}/tr/opengraph-image`],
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

const BASE = 'https://eduentry.com'
const FEATURED_BLOG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Son Blog Yazıları — Eduentry',
  url: `${BASE}/tr/blog`,
  itemListElement: [...BLOG_POSTS_TR]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6)
    .map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.title,
      url: `${BASE}/tr/blog/${p.slug}`,
    })),
}

const ACADEMIC_PROGRAM_SCHEMA_TR = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'Uyarlanabilir Akademik Değerlendirme — 6–17 Yaş',
  description: 'Türkçe, Matematik, Sözel ve Sözel Olmayan Akıl Yürütme alanlarında UK, ABD, PISA ve IB standartlarıyla karşılaştırmalı ücretsiz uyarlanabilir değerlendirme.',
  url: 'https://eduentry.com/tr',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: 'Akademik Değerlendirme Raporu', credentialCategory: 'certificate' },
  timeToComplete: 'PT90M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'Ön koşul gerekmez',
  hasCourse: [
    { '@type': 'Course', name: 'Türkçe', description: 'Okuduğunu anlama, dilbilgisi, kelime bilgisi — 15 uyarlanabilir soru' },
    { '@type': 'Course', name: 'Matematik', description: 'Aritmetik, cebir, geometri, problem çözme — 15 uyarlanabilir soru' },
    { '@type': 'Course', name: 'Sözel Akıl Yürütme', description: 'Analoglar, sınıflandırmalar, diziler — 15 uyarlanabilir soru' },
    { '@type': 'Course', name: 'Sözel Olmayan Akıl Yürütme', description: 'Örüntüler, uzamsal akıl yürütme, matrisler — 15 uyarlanabilir soru' },
  ],
}

const INTERNSHIP_PROGRAM_SCHEMA_TR = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'Staj Hazırlık Değerlendirmesi',
  description: '14 yaş üstü lise öğrencileri için 34 soruluk uyarlanabilir değerlendirme — Teknoloji, İş Dünyası, Veri Analitiği ve Dijital Pazarlama alanlarında genel yetenek, alan bilgisi ve iş yeri becerilerini ölçer.',
  url: 'https://eduentry.ai/tr',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: 'Staj Hazırlık Raporu', credentialCategory: 'certificate' },
  timeToComplete: 'PT20M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'Ön koşul gerekmez',
  hasCourse: [
    { '@type': 'Course', name: 'Teknoloji', description: 'Teknoloji ve yazılım stajları için yetenek, alan bilgisi ve iş yeri becerileri' },
    { '@type': 'Course', name: 'İş Dünyası', description: 'İş ve finans stajları için yetenek, alan bilgisi ve iş yeri becerileri' },
    { '@type': 'Course', name: 'Veri Analitiği', description: 'Veri analitiği stajları için yetenek, alan bilgisi ve iş yeri becerileri' },
    { '@type': 'Course', name: 'Dijital Pazarlama', description: 'Dijital pazarlama stajları için yetenek, alan bilgisi ve iş yeri becerileri' },
  ],
}

const PERSONALITY_PROGRAM_SCHEMA_TR = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOccupationalProgram',
  name: 'Kişilik ve Kişilik Özellikleri Değerlendirmesi — 6–20 Yaş',
  description: 'Ebeveyn tarafından doldurulan VIA Kişilik Özellikleri anketi. 6 erdem üzerinde 24 karakter özelliğini belirler ve yapay zeka destekli güçlü yönler ile gelişim raporu oluşturur.',
  url: 'https://eduentry.com/tr/kisilik-degerlendirmesi',
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.com' },
  educationalCredentialAwarded: { '@type': 'EducationalOccupationalCredential', name: 'Kişilik Özellikleri Raporu', credentialCategory: 'certificate' },
  timeToComplete: 'PT15M',
  educationalProgramMode: 'online',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY', availability: 'https://schema.org/InStock' },
  programPrerequisites: 'Ön koşul gerekmez — ebeveyn tarafından çocuk adına doldurulur',
  hasCourse: [
    { '@type': 'Course', name: 'Bilgelik', description: 'Merak, Yaratıcılık, Öğrenme Sevgisi, Bakış Açısı, Yargılama' },
    { '@type': 'Course', name: 'Cesaret', description: 'Cesaret, Azim, Dürüstlük, Canlılık' },
    { '@type': 'Course', name: 'İnsanlık', description: 'Sevgi, Nezaket, Sosyal Zeka' },
    { '@type': 'Course', name: 'Adalet', description: 'Takım çalışması, Adalet, Liderlik' },
    { '@type': 'Course', name: 'Ölçülülük', description: 'Affetme, Alçakgönüllülük, Tedbirlilik, Öz-düzenleme' },
    { '@type': 'Course', name: 'Aşkınlık', description: 'Minnettarlık, Umut, Mizah, Güzelliği Takdir, Maneviyat' },
  ],
}

const SOFTWARE_SCHEMA_TR = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Eduentry',
  url: 'https://eduentry.com',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web Browser',
  description: 'Yapay zeka destekli ücretsiz değerlendirmeler — akademik kıyaslama, VIA karakter güçleri kişilik değerlendirmesi ve staj hazırlığı — 6 yaş ve üzeri çocuklar için.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', description: 'Ücretsiz — abonelik gerekmez' },
}

export default function TurkishHomePage() {
  const posts = BLOG_POSTS_TR.slice(0, 3).map((p) => ({ slug: p.slug, title: p.shortTitle }))
  return (
    <main className="min-h-screen bg-white" lang="tr">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_SCHEMA_TR) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ACADEMIC_PROGRAM_SCHEMA_TR) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(INTERNSHIP_PROGRAM_SCHEMA_TR) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSONALITY_PROGRAM_SCHEMA_TR) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FEATURED_BLOG_SCHEMA) }} />
      <HomePage locale="tr" posts={posts} />
    </main>
  )
}
