import type { Metadata } from 'next'
import { POTENTIAL_LANGUAGES } from '@/lib/page-alternates'
import Link from 'next/link'

const BASE_URL = 'https://eduentry.com'
const REGISTER_URL = '/ar/taqyim-acadimi'

export const metadata: Metadata = {
  title: 'الوضع المعرفي الحقيقي لطفلك — تقييم مجاني',
  description:
    'اعرف مستوى طفلك في اللغة العربية والرياضيات والاستدلال من خلال اختبار تكيفي مجاني. 60 سؤالاً، نحو 30–45 دقيقة، ودرجات تقديرية.',
  keywords: [
    'ما هو الوضع المعرفي لطفلي',
    'المكانة الأكاديمية لطفلي بين الأقران',
    'اختبار الوضع المعرفي للأطفال',
    'تقييم معرفي للأطفال',
    'اختبار أطفال مجاني',
    'اختبار إمكانيات الطفل',
    'اختبار القدرة المعرفية مجاني',
    'تقييم أكاديمي للأطفال',
    'اختبار التفكير اللفظي للأطفال',
    'اختبار تكيفي للأطفال',
    'اختبار ذكاء الأطفال مجاني',
    'مقارنة المعايير الدولية',
    'تحليل درجات الطفل المدرسية',
  ],
  alternates: {
    canonical: `${BASE_URL}/ar/imkaniyat-tiflik`,
    languages: POTENTIAL_LANGUAGES,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website',
    url: `${BASE_URL}/ar/imkaniyat-tiflik`,
    siteName: 'Eduentry',
    title: 'ما هو الوضع المعرفي لطفلي؟ — تقييم أكاديمي مجاني',
    description: 'اعرف مستوى طفلك في اللغة العربية والرياضيات والاستدلال من خلال اختبار تكيفي مجاني. 60 سؤالاً، نحو 30–45 دقيقة، ودرجات تقديرية.',
    locale: 'ar_AE',
    images: [{ url: `${BASE_URL}/ar/opengraph-image`, width: 1200, height: 630, alt: 'التقييم المعرفي لطفلك — Eduentry' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ما هو الوضع المعرفي لطفلي؟ — تقييم أكاديمي مجاني',
    description: 'اعرف مستوى طفلك في اللغة العربية والرياضيات والاستدلال من خلال اختبار تكيفي مجاني. 60 سؤالاً، نحو 30–45 دقيقة، ودرجات تقديرية.',
    images: [`${BASE_URL}/ar/opengraph-image`],
  },
}

const DOMAINS = [
  {
    icon: '📖',
    title: 'القراءة والمحو الأمية',
    desc: 'فهم القراءة والقواعد النحوية والمفردات. القدرة على تحليل النصوص واستخلاص الاستنتاجات.',
  },
  {
    icon: '📐',
    title: 'الرياضيات والتفكير العددي',
    desc: 'الحساب والجبر والهندسة وتفسير البيانات. التفكير العددي المستقل عن المنهج الدراسي.',
  },
  {
    icon: '🧠',
    title: 'التفكير اللفظي',
    desc: 'التماثلات والتصنيفات والمنطق اللفظي. القدرة على التفكير وإقامة العلاقات من خلال اللغة.',
  },
  {
    icon: '🔷',
    title: 'التفكير المكاني غير اللفظي',
    desc: 'التعرف على الأنماط والتفكير المكاني والمصفوفات المجردة. المجال المعرفي الأكثر أهمية لمجالات STEM.',
  },
]

const SCIENCE_POINTS = [
  {
    title: 'الاختبار التكيفي بالحاسوب (CAT)',
    desc: 'تعتمد صعوبة كل سؤال على الإجابات السابقة. الإجابة الصحيحة تؤدي إلى سؤال أصعب، والخاطئة إلى سؤال أسهل. هناك 15 سؤالاً لكل مادة.',
  },
  {
    title: 'نموذج IRT اللوجستي ثنائي المعامل (2PL)',
    desc: 'تُحسب الدرجة بنظرية الاستجابة للفقرة (2PL) من الإجابات ومن صعوبة الأسئلة. وهي توضح أكثر من مجرد عدد الإجابات الصحيحة، لكنها تقدير وليست قياساً دقيقاً.',
  },
  {
    title: 'مقياس المعيار العالمي',
    desc: 'مقياس متوسطه 100 وانحرافه المعياري 15. الدرجات تقديرية: لا تستند إلى عينة وطنية أو دولية من الأطفال، ولا يمكن استبدالها بنتائج الاختبارات الرسمية.',
  },
]

const FAQS = [
  {
    q: 'ماذا يُظهر تقييم الوضع المعرفي لطفلي؟',
    a: 'يغطي التقييم أربعة مجالات: اللغة العربية والرياضيات والاستدلال اللفظي والاستدلال غير اللفظي. ويعطي لكل مجال درجة تقديرية على مقياس متوسطه 100 وترتيباً مئينياً. يُحسب الترتيب المئيني من منحنى التوزيع الطبيعي، وليس ترتيباً بين طلاب حقيقيين.',
  },
  {
    q: 'هل تكشف الدرجات المدرسية عن الإمكانيات الحقيقية لطفلي؟',
    a: 'ليس دائماً. تُظهر الدرجات المدرسية غالباً ما تم تدريسه في الصف. أما مهارات مثل الاستدلال والتعرف على الأنماط فتظهر فيها بدرجة أقل. لذلك قد تختلف الدرجات عن نتائج هذا الاختبار، ومن المفيد النظر إلى الاثنين معاً.',
  },
  {
    q: 'هل التقييم مجاني؟',
    a: 'نعم، مجاني تماماً. لا توجد رسوم أو اشتراك، ويمكنك البدء دون إنشاء حساب. تحتاج إلى حساب مجاني لرؤية التقرير الكامل.',
  },
  {
    q: 'كم من الوقت يستغرق الاختبار؟',
    a: 'نحو 10 دقائق لكل مادة، و30 إلى 45 دقيقة في المجموع. يُحفظ الاختبار ويمكن لطفلك المتابعة من حيث توقف.',
  },
  {
    q: 'ما الفئة العمرية المناسبة له؟',
    a: 'للأطفال الذين تتراوح أعمارهم بين 6 و17 عاماً. يتم معايرة النظام تلقائياً لكل فئة عمرية؛ تتكيف الأسئلة مع مستوى الطفل.',
  },
  {
    q: 'ماذا يخبرني التقرير؟',
    a: 'يتضمن التقرير درجات وترتيبات مئينية تقديرية في أربعة مجالات، وأقوى مجال، والمجال الذي يحتاج إلى التدريب أولاً، واقتراحات مُعدّة بالذكاء الاصطناعي. ولا ينبغي أن يكون الأساس الوحيد لقرارات مثل اختيار المدرسة.',
  },
  {
    q: 'كيف يختلف هذا عن الاختبارات المدرسية؟',
    a: 'تقيس الاختبارات المدرسية المعرفة بمنهج محدد. يشمل هذا الاختبار اللغة العربية والرياضيات، وأيضاً الاستدلال اللفظي وغير اللفظي. وتصبح الأسئلة أسهل أو أصعب حسب الإجابات.',
  },
  {
    q: 'طفلي لديه ذكاء مكاني عالٍ لكن درجاته ضعيفة. هل هذا طبيعي؟',
    a: 'نعم، قد يحدث ذلك. لا يظهر الاستدلال المكاني كثيراً في الدرجات المدرسية. إذا كان الفرق كبيراً أو كان يقلقك فتحدث إلى معلم طفلك.',
  },
  {
    q: 'هل يمكنني مشاركة النتائج مع المدرسة؟',
    a: 'نعم. يمكنك مشاركة التقرير مع المعلم، فهو بداية جيدة للحديث عن نقاط القوة والضعف. وضّح أنه تقييم استرشادي أُجري في المنزل وليس نتيجة رسمية.',
  },
  {
    q: 'هل يحدد الموهبة أو المواهب الخاصة؟',
    a: 'لا. لا يمكن لهذا الاختبار تشخيص الموهبة، ولا حالات مثل عسر القراءة أو عسر الحساب أو اضطراب فرط الحركة ونقص الانتباه. قد تكون الدرجة المرتفعة سبباً جيداً للحديث مع المدرسة. أما النتيجة الرسمية فتحتاج إلى تقييم مختص.',
  },
]

const PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${BASE_URL}/ar/imkaniyat-tiflik#webpage`,
  url: `${BASE_URL}/ar/imkaniyat-tiflik`,
  name: 'ما هو الوضع المعرفي لطفلي؟ — تقييم أكاديمي مجاني',
  description: 'اعرف مستوى طفلك في اللغة العربية والرياضيات والاستدلال من خلال اختبار تكيفي مجاني. 60 سؤالاً، نحو 30–45 دقيقة، ودرجات تقديرية.',
  inLanguage: 'ar',
  isPartOf: { '@type': 'WebSite', '@id': `${BASE_URL}/#website` },
}

const SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${BASE_URL}/ar/imkaniyat-tiflik#service`,
  name: 'التقييم المعرفي للأطفال',
  description: 'تقييم تكيفي مجاني للأطفال من سن 6 إلى 17 عاماً: اللغة العربية والرياضيات والاستدلال اللفظي وغير اللفظي.',
  provider: { '@type': 'Organization', name: 'Eduentry', url: BASE_URL },
  url: `${BASE_URL}/ar/imkaniyat-tiflik`,
  inLanguage: 'ar',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'AED', availability: 'https://schema.org/InStock' },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${BASE_URL}/ar` },
    { '@type': 'ListItem', position: 2, name: 'إمكانيات طفلك', item: `${BASE_URL}/ar/imkaniyat-tiflik` },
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
  { href: '/ar/blog/ikhtibar-akademi-majani-quwat-duaf-tiflak', tag: 'تقييم', title: 'اختبار أكاديمي مجاني: اكتشف الوضع المعرفي الحقيقي لطفلك' },
  { href: '/ar/blog/iktishaf-mawahib-tiflak-dalil-walidain-jadid', tag: 'دليل', title: 'اكتشاف مواهب طفلك: دليل الوالدين الحديث' },
  { href: '/ar/blog/tifl-dhaki-darajat-saiya', tag: 'دليل', title: 'طفل ذكي، درجات سيئة: دليل للوالدين' },
]

export default function ImkaniyatTiflikPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      <div className="bg-[#0a0a0a] text-white text-center py-2 text-xs font-medium tracking-wide" dir="rtl">
        <span className="opacity-60">مدعوم من</span>{' '}
        <span className="font-semibold">Magenta Networks Pte Ltd</span>
        <span className="opacity-60"> (سنغافورة)</span>
      </div>

      <section className="bg-gradient-to-b from-[#f5f3ff] to-white pt-20 pb-16 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-xs font-semibold text-indigo-700 uppercase tracking-wider" dir="rtl">تقييم معرفي مجاني</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4" dir="rtl">
            اكتشف الوضع المعرفي<br />
            <span className="text-indigo-600">الحقيقي لطفلك</span>
          </h1>

          <p className="text-lg text-gray-600 mb-8 leading-relaxed" dir="rtl">
            60 سؤالاً في أربعة مجالات تتكيف صعوبتها مع إجابات طفلك. تحصل على تقرير مجاني يوضح نقاط قوته وما يحتاج إلى التدرب عليه. الدرجات تقديرية.
          </p>

          <Link
            href={REGISTER_URL}
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base px-8 py-4 rounded-xl transition-colors shadow-lg shadow-indigo-200"
          >
            <span dir="rtl">تقييم الإمكانيات المعرفية (مجاناً)</span>
          </Link>

          <p className="mt-4 text-xs text-gray-500" dir="rtl">
            مجاني &nbsp;•&nbsp; ابدأ دون حساب &nbsp;•&nbsp; نحو 30–45 دقيقة
          </p>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-white py-5 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: '📊', label: 'أسئلة تكيفية', sub: 'نظرية الاستجابة للفقرة (IRT)' },
            { icon: '🇸🇬', label: 'Magenta Networks', sub: 'كيان مسجل في سنغافورة' },
            { icon: '🤖', label: 'Claude AI (Anthropic)', sub: 'محرك الاختبار التكيفي' },
            { icon: '🔒', label: 'متوافق مع GDPR', sub: 'خصوصية بيانات الطلاب' },
          ].map((b) => (
            <div key={b.label} className="flex flex-col items-center text-center gap-1 p-3">
              <span className="text-2xl">{b.icon}</span>
              <span className="text-xs font-semibold text-gray-900" dir="rtl">{b.label}</span>
              <span className="text-[11px] text-gray-500" dir="rtl">{b.sub}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-3xl mx-auto" dir="rtl">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">ما هو الوضع المعرفي لطفلي؟</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>يغطي الاختبار أربعة مجالات:</strong> اللغة العربية والرياضيات والاستدلال اللفظي والاستدلال غير اللفظي. ويعطي لكل مجال درجة تقديرية على مقياس متوسطه 100 وترتيباً مئينياً. وهو ليس ترتيباً بين طلاب حقيقيين.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            تُظهر الدرجات المدرسية غالباً ما تم تدريسه في الصف. ينظر هذا الاختبار أيضاً إلى الاستدلال، لذلك قد يعطي صورة مختلفة. والأفضل أخذ الاثنين في الاعتبار.
          </p>
          <Link
            href={REGISTER_URL}
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
          >
            ابدأ التقييم المجاني ←
          </Link>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#f9f8ff]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12" dir="rtl">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">ماذا نقيس؟</h2>
            <p className="text-gray-500 text-base">أربعة مجالات، لكل منها درجة وترتيب مئيني تقديريان.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {DOMAINS.map((d) => (
              <div key={d.title} className="border border-gray-100 bg-white rounded-2xl p-6 hover:border-indigo-100 hover:shadow-sm transition-all" dir="rtl">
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
          <div className="text-center mb-12" dir="rtl">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">الأساس العلمي لـ Eduentry</h2>
            <p className="text-gray-500 text-base">لماذا يختلف عن الاختبارات والاستبيانات العادية؟</p>
          </div>
          <div className="flex flex-col gap-6">
            {SCIENCE_POINTS.map((s) => (
              <div key={s.title} className="bg-[#f9f8ff] rounded-2xl border border-indigo-50 p-6" dir="rtl">
                <h3 className="text-base font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-8 leading-relaxed" dir="rtl">
            تُقنَّن اختبارات مثل CAT4 وNWEA MAP على مجموعات كبيرة من الطلاب. أما Eduentry فهو تقييم استرشادي مجاني: لا يغني عنها ولا يمكن استبدال درجاته بدرجاتها.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#f9f8ff]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-3" dir="rtl">نموذج تقرير: ملف في أربعة مجالات</h2>
          <p className="text-gray-500 text-base mb-10" dir="rtl">عند اكتمال الاختبار، يتلقى الوالدان تقريراً مفصلاً يتضمن درجات وترتيبات مئينية تقديرية في أربعة مجالات.</p>

          <Link href="/ar/taqrir-namudhaji" className="block group">
            <div className="border-2 border-indigo-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:border-indigo-300 transition-all bg-gradient-to-br from-indigo-50 to-white">
              <div className="bg-indigo-600 px-6 py-4 text-right">
                <div className="flex items-center justify-between">
                  <div className="bg-white/20 rounded-lg px-3 py-1">
                    <p className="text-white text-xs font-semibold">PDF</p>
                  </div>
                  <div dir="rtl">
                    <p className="text-white font-bold text-sm">ملف في أربعة مجالات</p>
                    <p className="text-indigo-200 text-xs mt-0.5">Eduentry · تقرير التقييم المعرفي</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[
                    { label: 'العربية والمحو الأمية', score: '105', pct: 'المئين 63' },
                    { label: 'الرياضيات والعددي', score: '112', pct: 'المئين 79' },
                    { label: 'التفكير اللفظي', score: '118', pct: 'المئين 88' },
                    { label: 'التفكير المكاني', score: '124', pct: 'المئين 95' },
                  ].map((item) => (
                    <div key={item.label} className="bg-white border border-gray-100 rounded-xl p-4 text-right shadow-sm" dir="rtl">
                      <p className="text-[11px] text-gray-500 mb-1">{item.label}</p>
                      <p className="text-2xl font-extrabold text-indigo-600">{item.score}</p>
                      <p className="text-[11px] font-semibold text-green-600 mt-0.5">{item.pct}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-indigo-50 rounded-xl p-4 text-right" dir="rtl">
                  <p className="text-xs font-bold text-indigo-900 mb-1">🏆 المجال الأقوى: التفكير المكاني</p>
                  <p className="text-xs text-indigo-700 leading-relaxed">الطفل في هذا المثال أعلى بوضوح من متوسط المقياس في التعرف على الأنماط والاستدلال المكاني.</p>
                </div>
                <p className="text-indigo-600 text-sm font-semibold mt-4 group-hover:underline" dir="rtl">عرض نموذج التقرير الكامل ←</p>
              </div>
            </div>
          </Link>

          <div className="mt-10">
            <Link
              href={REGISTER_URL}
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base px-8 py-4 rounded-xl transition-colors shadow-lg shadow-indigo-200"
            >
              <span dir="rtl">تقييم الإمكانيات المعرفية (مجاناً)</span>
            </Link>
            <p className="mt-3 text-xs text-gray-500" dir="rtl">مجاني &nbsp;•&nbsp; ابدأ دون حساب &nbsp;•&nbsp; نحو 30–45 دقيقة</p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center" dir="rtl">الأسئلة الشائعة</h2>
          <div className="flex flex-col divide-y divide-gray-100">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group py-5">
                <summary className="flex justify-between items-start cursor-pointer list-none gap-4">
                  <span className="text-indigo-400 text-lg leading-none mt-0.5 shrink-0 group-open:rotate-45 transition-transform">+</span>
                  <span className="text-sm font-semibold text-gray-900 leading-snug" dir="rtl">{q}</span>
                </summary>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed" dir="rtl">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-[#f9f8ff]">
        <div className="max-w-3xl mx-auto" dir="rtl">
          <h2 className="text-xl font-bold text-gray-900 mb-6">أدلة ذات صلة</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {RELATED_POSTS.map((p) => (
              <Link key={p.href} href={p.href} className="border border-gray-100 bg-white rounded-xl p-5 hover:border-indigo-100 transition-colors">
                <div className="text-xs font-semibold text-indigo-600 mb-2" dir="rtl">{p.tag}</div>
                <div className="font-semibold text-gray-900 text-sm leading-snug" dir="rtl">{p.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#0a0a0a] text-white py-6 px-6 text-center">
        <p className="text-xs text-white/50 mb-1" dir="rtl">Magenta Networks Pte Ltd (سنغافورة)</p>
        <Link href={REGISTER_URL} className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold transition-colors" dir="rtl">
          ابدأ التقييم المجاني ←
        </Link>
      </div>
    </>
  )
}
