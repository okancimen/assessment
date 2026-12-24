import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { cohortText } from '@/app/ai/_lib/cohorts'
import { FELLOWSHIP_LANGUAGES } from '@/app/ai/_lib/fellowship-i18n'

const BASE_URL = 'https://eduentry.ai'
const PAGE_URL = `${BASE_URL}/tr/work-experience`

export const metadata: Metadata = {
  title: { absolute: 'Global Kariyer Programı, 14–22 Yaş (Ücretli) — Eduentry.ai' },
  description:
    'Magenta Networks’ün 14–22 yaş için ücretli hibrit programı. Okul döneminde aylık 1.500 ABD doları, 3 aylık program toplam 4.500 ABD doları. Ücretsiz 20 dakikalık testle başla.',
  alternates: { canonical: PAGE_URL, languages: FELLOWSHIP_LANGUAGES },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    title: 'Global Kariyer Programı, 14–22 Yaş (Ücretli) — Eduentry.ai',
    description: 'Magenta Networks’ün 14–22 yaş için ücretli hibrit programı. Okul döneminde aylık 1.500 ABD doları, 3 aylık program toplam 4.500 ABD doları. Ücretsiz 20 dakikalık testle başla.',
    url: PAGE_URL,
    siteName: 'Eduentry.ai',
    images: [{ url: `${BASE_URL}/opengraph-image`, width: 1200, height: 630, alt: 'Eduentry.ai Global Kariyer Programı' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@eduentrycom',
    creator: '@eduentrycom',
    title: 'Global Kariyer Programı, 14–22 Yaş (Ücretli) — Eduentry.ai',
    description: 'Magenta Networks’ün 14–22 yaş için ücretli hibrit programı. Okul döneminde aylık 1.500 ABD doları, 3 aylık program toplam 4.500 ABD doları. Ücretsiz 20 dakikalık testle başla.',
    images: [`${BASE_URL}/opengraph-image`],
  },
}

const TRACKS = [
  {
    icon: '⬡',
    title: 'YZ & Yazılım Mühendisliği',
    desc: 'Kod analizi, asenkron git iş akışları, sistem tasarım mantığı ve API entegrasyon problem çözme.',
    color: '#A78BFA',
    bg: 'rgba(167,139,250,0.08)',
    border: 'rgba(167,139,250,0.2)',
    href: 'https://eduentry.ai/tr/teknoloji',
  },
  {
    icon: '◉',
    title: 'Veri Analitiği & Mühendisliği',
    desc: 'Python, SQL, veri boru hattı akıl yürütme, grafik yorumlama ve istatistiksel karar verme.',
    color: '#60A5FA',
    bg: 'rgba(96,165,250,0.08)',
    border: 'rgba(96,165,250,0.2)',
    href: 'https://eduentry.ai/tr/veri-analitigi',
  },
  {
    icon: '◇',
    title: 'Dijital Büyüme & Pazarlama',
    desc: 'SEO, AI içerik iş akışları, kampanya analitiği, huni optimizasyonu ve performans raporlama.',
    color: '#34D399',
    bg: 'rgba(52,211,153,0.08)',
    border: 'rgba(52,211,153,0.2)',
    href: 'https://eduentry.ai/tr/dijital-pazarlama',
  },
  {
    icon: '◈',
    title: 'İş Geliştirme & Teknoloji Araştırması',
    desc: 'Pazar araştırması, iş iletişimi, rekabet analizi ve teknik şartname yazımı.',
    color: '#F59E0B',
    bg: 'rgba(245,158,11,0.08)',
    border: 'rgba(245,158,11,0.2)',
    href: 'https://eduentry.ai/tr/is-dunyasi',
  },
]

const faqList = (cohort: ReturnType<typeof cohortText>) => [
  {
    q: 'Başvuru için kim uygun?',
    a: 'Dünyanın her yerinden 14–22 yaş arası öğrenciler başvurabilir. Üniversite öğrencileri program formunu doldurur. Lise öğrencileri bunun yerine staj hazırlık testimizi çözer. Not ortalaması şartı yoktur. En yüksek puan alan %10, 48 saatlik pratik göreve davet edilir; kime yer verileceğini bu görev belirler. 18 yaşından küçüksen, katılmadan önce anne, baba veya velinin onayı gerekir.',
  },
  {
    q: 'Program ne kadar zaman gerektiriyor?',
    a: 'Okul döneminde lise öğrencileri için haftada 2–3 saat. Üniversite öğrencileri ve yaz programına katılan herkes için 3 ay boyunca haftada 10–15 saat. %80\'i Magenta Networks\'ün yönettiği şirketlerde gerçek projeler üzerinde uzaktan çalışma (Jira, Slack, GitHub). %20\'si Magenta Networks mentorlarıyla haftalık toplantılar ve Capstone Demo Günü.',
  },
  {
    q: 'Başvurmanın veya katılmanın maliyeti var mı?',
    a: 'AI testi ücretsizdir. Program ise ücretlidir. Lise öğrencileri okul döneminde aydan aya, aylık 1.500 ABD doları öder. Üniversite öğrencileri ve yaz programına katılan herkes 3 ay için toplam 4.500 ABD doları öder. Bu maaşlı bir iş değildir; katılıp katılmayacağına ancak sana yer teklif edildikten sonra karar verirsin.',
  },
  {
    q: 'İptal edersem ücret iadesi alabilir miyim?',
    a: 'Başlangıç tarihinden önce iptal edersen ücretin tamamını iade ederiz. Başlangıç tarihinden sonra iade yapılmaz. Bu, tüketici olarak yasal haklarını etkilemez.',
  },
  {
    q: 'Programın ardından ne olur?',
    a: 'Katılımcılar doğrulanmış Eduentry.ai Program Sertifikası, ayrıntılı beceri raporu ve Magenta Networks referansı alır. ',
  },
  {
    q: '48 saatlik mikro görev nedir?',
    a: 'Kısa listeye alınan adaylar (AI testinin ilk %10\'u) seçilen alana uygun gerçek bir Jira/GitHub görevi alır. Bu pratik, zaman sınırlı bir alıştırmadır — test değil. Tamamlanması yaklaşık 2–4 saat sürer.',
  },
  {
    q: 'Bir sonraki dönem ne zaman başlıyor, son başvuru ne zaman?',
    a: cohort.faq,
  },
]

const SERVICE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Magenta Networks Global Kariyer Programı',
  description: '14–22 yaş arası öğrenciler için ücretli hibrit program: Magenta Networks’ün yönettiği şirketlerde gerçek projeler, haftalık mentorluk ve sertifika. Önce ücretsiz test, ardından ilk %10 için pratik görev.',
  url: `${PAGE_URL}`,
  provider: { '@type': 'Organization', name: 'Eduentry', url: 'https://eduentry.ai' },
  serviceType: 'Çalışma Deneyimi Programı',
  areaServed: 'Worldwide',
  inLanguage: 'tr',
  offers: [
    { '@type': 'Offer', name: 'Okul dönemi, aylık', availability: 'https://schema.org/InStock', priceSpecification: { '@type': 'UnitPriceSpecification', price: '1500', priceCurrency: 'USD', unitCode: 'MON' } },
    { '@type': 'Offer', name: 'Yaz ve üniversite, 3 ay', availability: 'https://schema.org/InStock', price: '4500', priceCurrency: 'USD' },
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

export default function WorkExperienceTRPage() {
  const cohort = cohortText('tr')
  const faqs = faqList(cohort)
  return (
    <main className="flex-1 bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSON_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden min-h-screen flex flex-col justify-center px-6 pt-24 pb-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.25]"
          style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
        />
        <div className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full opacity-[0.12] blur-[140px]" style={{ background: '#A78BFA' }} />
        <div className="pointer-events-none absolute right-0 top-0 w-[400px] h-[400px] rounded-full opacity-[0.06] blur-0 sm:blur-[120px]" style={{ background: '#4141DD' }} />

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-semibold tracking-widest mb-10"
            style={{
              border: '1px solid rgba(167,139,250,0.5)',
              background: 'rgba(167,139,250,0.08)',
              color: '#A78BFA',
              boxShadow: '0 0 24px rgba(167,139,250,0.15)',
            }}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] animate-pulse" />
            {cohort.badge} &nbsp;·&nbsp; EN FAZLA 5 KİŞİ
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08] mb-6">
            Eğitimini<br />
            <span style={{ background: 'linear-gradient(135deg, #A78BFA 0%, #4141DD 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Global Teknoloji Merkezlerine Bağla
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-4">
            20 dakikalık AI Staj Hazırlık Testini tamamla. İlk %10, 14–22 yaş için
            <strong className="text-white"> ücretli hibrit programda</strong> yer almak üzere pratik bir göreve davet edilir. Test ücretsizdir. Program okul döneminde aylık 1.500 ABD doları, 3 aylık seçenekte toplam 4.500 ABD dolarıdır.
          </p>

          <p className="text-sm text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
            Eduentry’nin sahibi Magenta Networks’tür. Projeler dışarıdaki işverenler için değil, Magenta Networks’ün yönettiği şirketler içindir.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <Link
              href="/tr/work-experience/apply"
              className="px-8 py-4 rounded-xl font-semibold text-black text-base transition-all hover:opacity-90 active:scale-[0.98]"
              style={{
                background: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)',
                boxShadow: '0 0 32px rgba(167,139,250,0.35)',
              }}
            >
              Ücretsiz AI Testini Başlat (20 Dk)
            </Link>
            <a
              href="#cohort"
              className="px-8 py-4 rounded-xl font-semibold text-white text-base border border-white/20 hover:bg-white/[0.06] transition-all"
            >
              Program Yapısını Gör
            </a>
          </div>
          <p className="-mt-8 mb-14 text-sm text-gray-400">
            Lisede misin? Bunun yerine <Link href="/tr/apply" className="text-[#A78BFA] hover:underline">lise öğrencileri için testi çöz</Link>. {cohort.deadline}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <span className="text-xs text-white/30 uppercase tracking-widest font-mono">Programı yürüten</span>
            <a href="https://mgnnetworks.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:opacity-100 opacity-80 transition-opacity cursor-pointer group">
              <Image src="/logos/magenta-networks.png" alt="Magenta Networks" width={28} height={28} className="rounded-sm opacity-90" style={{ filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.1))' }} />
              <span className="text-sm text-white/60 font-medium group-hover:text-white/90 group-hover:underline transition-colors">Magenta Networks</span>
            </a>
            <div className="flex items-center gap-1.5">
              <span className="text-[#A78BFA] text-sm">✦</span>
              <span className="text-sm text-white/60">Claude AI Uyarlanabilir Motoru</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#60A5FA] text-sm">⬡</span>
              <span className="text-sm text-white/60">Jira & Slack Entegrasyonu</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#34D399] text-sm">✓</span>
              <span className="text-sm text-white/60">GDPR Uyumlu</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4 Alanlar ────────────────────────────────────────────────────── */}
      <section className="px-6 py-24 bg-[#050505]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-mono tracking-widest text-[#A78BFA] mb-3">DEĞERLENDİRME ALANLARI</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Kariyer Alanını Seç</h2>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto">Değerlendirmen seçtiğin alana göre kalibre edilir. Sorular ezberlemeyi değil, gerçek dünyadaki uygulamalı düşünmeyi test eder.</p>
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
                  Daha fazla →
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Program Modeli ─────────────────────────────────────────────────── */}
      <section id="cohort" className="px-6 py-24 bg-black">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-mono tracking-widest text-[#A78BFA] mb-3">PROGRAM</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">14–22 Yaş İçin Ücretli Hibrit Program</h2>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto">Gerçek projeler ve haftalık mentorluk. Katılım ücretlidir.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mb-6">
            <div className="rounded-2xl p-8 border border-white/[0.1] bg-white/[0.02]">
              <h3 className="text-xl font-bold text-white mb-4">Okul dönemi</h3>
              <dl className="text-sm">
                <div className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                  <dt className="text-gray-400">Kimler</dt>
                  <dd className="text-white text-right">Lise öğrencileri</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                  <dt className="text-gray-400">Süre</dt>
                  <dd className="text-white text-right">Haftada 2–3 saat</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                  <dt className="text-gray-400">Dönem</dt>
                  <dd className="text-white text-right">Aydan aya</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                  <dt className="text-gray-400">Ücret</dt>
                  <dd className="text-white text-right">Aylık 1.500 ABD doları</dd>
                </div>
              </dl>
            </div>
            <div className="rounded-2xl p-8 border border-white/[0.1] bg-white/[0.02]">
              <h3 className="text-xl font-bold text-white mb-4">Yaz ve üniversite</h3>
              <dl className="text-sm">
                <div className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                  <dt className="text-gray-400">Kimler</dt>
                  <dd className="text-white text-right">Üniversite öğrencileri, yazın herkes</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                  <dt className="text-gray-400">Süre</dt>
                  <dd className="text-white text-right">Haftada 10–15 saat</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                  <dt className="text-gray-400">Dönem</dt>
                  <dd className="text-white text-right">3 ay</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-white/[0.06] py-2">
                  <dt className="text-gray-400">Ücret</dt>
                  <dd className="text-white text-right">Toplam 4.500 ABD doları</dd>
                </div>
              </dl>
            </div>
          </div>
          <p className="text-sm text-gray-400 text-center max-w-2xl mx-auto mb-14">
            Her ay en fazla 5 öğrenci alınır. Başvurular her dönemin başlangıcından 7 gün önce kapanır. Başlangıç tarihinden önce iptal edersen ücretin tamamı iade edilir; sonrasında iade yapılmaz. 18 yaşından küçükler için önce velinin onayı gerekir.
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="rounded-2xl p-8 border border-[#A78BFA]/20 bg-[#A78BFA]/[0.04]">
              <div className="text-5xl font-black text-[#A78BFA] mb-4">80<span className="text-3xl">%</span></div>
              <h3 className="text-xl font-bold text-white mb-3">Uzaktan Uygulama</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Magenta Networks’ün yönettiği şirketlerde gerçek projeler üzerinde çalış. Projeler, küresel teknoloji ekiplerinin de kullandığı Jira, Slack ve GitHub ile yönetilir.
              </p>
              <ul className="space-y-2">
                {['Gerçek şirket projeleri', 'Jira görev yönetimi', 'GitHub versiyon kontrolü', 'Slack asenkron iletişim'].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-white/70">
                    <span className="w-1 h-1 rounded-full bg-[#A78BFA]" />{item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl p-8 border border-[#4141DD]/20 bg-[#4141DD]/[0.04]">
              <div className="text-5xl font-black text-[#818CF8] mb-4">20<span className="text-3xl">%</span></div>
              <h3 className="text-xl font-bold text-white mb-3">Global Mentorluk & Toplantılar</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Magenta Networks mentorlarıyla haftalık kod ve strateji incelemeleri. Katılımcıların çalışmalarını Magenta Networks ekibine sunduğu Capstone Demo Günü ile tamamlanır.
              </p>
              <ul className="space-y-2">
                {['Haftalık mentor incelemeleri', 'Magenta Networks mentorları', 'Capstone Demo Günü', 'Doğrulanmış program sertifikası'].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-white/70">
                    <span className="w-1 h-1 rounded-full bg-[#818CF8]" />{item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Seçim Süreci ─────────────────────────────────────────────────── */}
      <section className="px-6 py-24 bg-[#050505]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-mono tracking-widest text-[#A78BFA] mb-3">SEÇİM SÜRECİ</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">2 Aşamalı Değerlendirme</h2>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto">Titiz, hızlı ve adil. Toplam zaman yatırımı 5 saatin altında.</p>
          </div>

          <div className="relative">
            <div className="hidden sm:block absolute left-[calc(50%-1px)] top-16 bottom-16 w-px bg-gradient-to-b from-[#A78BFA]/40 to-[#4141DD]/20" />
            <div className="space-y-6">
              <div className="relative flex sm:flex-row flex-col gap-6">
                <div className="sm:w-1/2 sm:pr-10 sm:text-right">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[#A78BFA] mb-2">
                    <span className="w-6 h-6 rounded-full border border-[#A78BFA]/50 flex items-center justify-center text-[10px] font-bold">01</span>
                    AŞAMA BİR
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">20 Dakikalık Uyarlanabilir AI Testi</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Sorular verdiğin cevaplara göre uyarlanır. Dört aşama: Genel Yetenek, Alan Bilgisi, Sosyal Beceriler (SJT) ve İlgi Profili.
                  </p>
                  <p className="mt-3 text-xs text-white/40">Ücretsiz · Cevaplarını kaydedebilmemiz için hesap gerekir</p>
                </div>
                <div className="hidden sm:flex sm:w-1/2 items-start justify-start sm:pl-10 pt-1">
                  <div className="rounded-xl px-4 py-2 text-xs font-mono border border-[#A78BFA]/20 bg-[#A78BFA]/[0.06] text-[#A78BFA]">
                    Hesabında yapay zeka hazırlık raporu
                  </div>
                </div>
              </div>

              <div className="relative flex sm:flex-row flex-col gap-6">
                <div className="hidden sm:flex sm:w-1/2 items-start justify-end sm:pr-10 pt-1">
                  <div className="rounded-xl px-4 py-2 text-xs font-mono border border-[#4141DD]/30 bg-[#4141DD]/[0.06] text-[#818CF8]">
                    Yalnızca ilk %10 davet edilir
                  </div>
                </div>
                <div className="sm:w-1/2 sm:pl-10">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[#818CF8] mb-2">
                    <span className="w-6 h-6 rounded-full border border-[#818CF8]/50 flex items-center justify-center text-[10px] font-bold">02</span>
                    AŞAMA İKİ
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">48 Saatlik Pratik Mikro Görev</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Seçtiğin alana atanmış gerçek Jira/GitHub görevi. Yalnızca kısa listeye alınan adaylar için. 2–4 saat sürer. Değerlendiriciler Magenta Networks mühendisleri ve stratejistleridir.
                  </p>
                  <p className="mt-3 text-xs text-white/40">Sana yer verilip verilmeyeceğini sonucun belirler</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/tr/work-experience/apply"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-black text-base transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)', boxShadow: '0 0 32px rgba(167,139,250,0.3)' }}
            >
              Ücretsiz Teste Başla →
            </Link>
          </div>
        </div>
      </section>

      {/* ── SSS ─────────────────────────────────────────────────────────── */}
      <section className="px-6 py-24 bg-black">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-mono tracking-widest text-[#A78BFA] mb-3">SSS</p>
            <h2 className="text-3xl font-bold text-white">Sık Sorulan Sorular</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="group border border-white/[0.08] rounded-xl overflow-hidden">
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none select-none text-white font-medium hover:bg-white/[0.03] transition-colors">
                  {faq.q}
                  <span className="text-white/40 group-open:rotate-45 transition-transform duration-200 text-xl leading-none flex-shrink-0">+</span>
                </summary>
                <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/[0.05] pt-4">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Daha Fazla Oku ────────────────────────────────────────────────── */}
      <section className="px-6 py-24 bg-[#050505] border-t border-white/[0.04]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-mono tracking-widest text-[#A78BFA] mb-3">DAHA FAZLA OKU</p>
            <h2 className="text-3xl font-bold text-white">İş Deneyimi Üzerine Okumalar</h2>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto text-sm">İş deneyimi üzerine genel araştırma ve rehberler. Bu çalışmalar bu programı incelemedi.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              {
                title: 'OECD Araştırması: Erken İş Deneyiminin Kariyer Sonuçları Üzerindeki Gizli Gücü',
                desc: 'OECD, erken iş deneyimi ile yetişkinlikteki iş sonuçları arasında ne buldu ve araştırma neyi söylemiyor?',
                href: '/tr/insights/oecd-teenage-work-experience-career-outcomes',
                tag: 'Araştırma',
                color: '#A78BFA',
              },
              {
                title: 'PISA 2025: Notlar Neden Düşüyor ve Çözüm Neden İş Deneyimi?',
                desc: 'PISA 2025 okuma ve matematikte ne buldu ve öğrenciler için ne anlama geliyor?',
                href: '/tr/insights/pisa-2025-work-experience-student-readiness',
                tag: 'Veri',
                color: '#60A5FA',
              },
              {
                title: '3 Aylık Program mı, Yarı Zamanlı İş mi? Nasıl Seçersin?',
                desc: 'Her birinin ne sunduğu, maliyeti ve nasıl karar vereceğin.',
                href: '/tr/insights/oecd-teenage-part-time-work-benefits',
                tag: 'Araştırma',
                color: '#34D399',
              },
              {
                title: 'Kariyerini Gerçekten İlerletecek Programı Nasıl Bulursun?',
                desc: 'Tüm programlar eşit değil. Üç ayını boşa harcayan programlardan bileşik büyüten programları ayıran şey nedir?',
                href: '/tr/insights/how-to-find-internship-as-student',
                tag: 'Rehber',
                color: '#F59E0B',
              },
            ].map((post) => (
              <Link
                key={post.href}
                href={post.href}
                className="group flex flex-col justify-between rounded-2xl p-7 border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all"
              >
                <div>
                  <span className="inline-block text-[10px] font-mono tracking-widest px-2 py-0.5 rounded-full mb-4 border" style={{ color: post.color, borderColor: `${post.color}40`, background: `${post.color}12` }}>
                    {post.tag}
                  </span>
                  <h3 className="text-white font-semibold text-sm leading-snug mb-3 group-hover:text-white/90">{post.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{post.desc}</p>
                </div>
                <p className="mt-5 text-xs font-medium group-hover:underline" style={{ color: post.color }}>Oku →</p>
              </Link>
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
            <Link href="/tr" className="hover:text-white/70 transition-colors">Ana Sayfa</Link>
            <Link href="/about" className="hover:text-white/70 transition-colors">Hakkında</Link>
            <Link href="/privacy" className="hover:text-white/70 transition-colors">Gizlilik</Link>
            <a href="https://mgnnetworks.com" target="_blank" rel="noopener noreferrer" className="hover:text-white/70 hover:underline transition-colors">Magenta Networks</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
