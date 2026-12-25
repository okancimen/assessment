import type { Metadata } from 'next'
import { METHODOLOGY_LANGUAGES } from '@/lib/page-alternates'
import Link from 'next/link'

const BASE_URL = 'https://eduentry.com'

export const metadata: Metadata = {
  title: 'منهجية التقييم: IRT وVIA',
  description: 'تقييم أكاديمي تكيفي بنظرية IRT ثنائية المعلمة وتقييم الشخصية بإطار VIA لقوى الشخصية — منهجيتان مستقلتان للأطفال من 6 إلى 17 عاماً.',
  keywords: 'نظرية الاستجابة للبند أطفال, تقييم تكيفي IRT, درجة معيارية أطفال, تقدير MAP, منهجية تقييم تعليمية, اختبار تكيفي',
  alternates: {
    canonical: `${BASE_URL}/ar/manhajiyya`,
    languages: METHODOLOGY_LANGUAGES,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: 'كيف يعمل Eduentry — منهجية التقييم التكيفي IRT',
    description: 'أسئلة تكيفية ونموذج IRT ثنائي المعلمة وتقدير MAP: كيف تُحسب الدرجات، وماذا تعني، وما الذي لا تستطيع قوله.',
    url: `${BASE_URL}/ar/manhajiyya`,
    locale: 'ar_AE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'كيف يعمل Eduentry — منهجية التقييم التكيفي IRT',
    description: 'أسئلة تكيفية ونموذج IRT ثنائي المعلمة وتقدير MAP: كيف تُحسب الدرجات، وماذا تعني، وما الذي لا تستطيع قوله.',
    images: [`${BASE_URL}/ar/manhajiyya/opengraph-image`],
  },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${BASE_URL}/ar` },
    { '@type': 'ListItem', position: 2, name: 'المنهجية', item: `${BASE_URL}/ar/manhajiyya` },
  ],
}

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'ما هو الاختبار التكيفي؟', acceptedAnswer: { '@type': 'Answer', text: 'الاختبار التكيفي هو تقنية تُعايِر كل سؤال في الوقت الفعلي بناءً على إجابات الطفل السابقة. على خلاف الاختبارات التقليدية ذات الأسئلة الثابتة، تُعدِّل هذه الطريقة مستوى الصعوبة وفق الأداء الفعلي لكل طالب.' } },
    { '@type': 'Question', name: 'ما هي نظرية الاستجابة للفقرة (IRT)؟', acceptedAnswer: { '@type': 'Answer', text: 'نظرية الاستجابة للفقرة (IRT) هي أسلوب قياس يربط مستوى الطفل باحتمال إجابته الصحيحة عن السؤال. يستخدم Eduentry النموذج ثنائي المعلمة الذي يراعي صعوبة السؤال وقدرته على التمييز.' } },
    { '@type': 'Question', name: 'كيف تعمل منهجية Eduentry؟', acceptedAnswer: { '@type': 'Answer', text: 'مع إجابة الطفل عن كل سؤال، يُحدِّث النظام تقدير مستواه ويُعدِّل صعوبة السؤال التالي. هناك 15 سؤالاً لكل مادة. والنتيجة تقدير وليست قياساً دقيقاً.' } },
    { '@type': 'Question', name: 'هل التقييمات متوافقة مع المعايير الدولية؟', acceptedAnswer: { '@type': 'Answer', text: 'ليس بشكل رسمي. يقدّم التقرير مقارنة تقريبية مع المنهج الوطني البريطاني ومستويات الصفوف الأمريكية وPISA وIB. وهذه ليست درجات محوّلة من الاختبارات الرسمية. ولا تستند الدرجات إلى عينة وطنية أو دولية من الأطفال، ويُقدَّر الترتيب المئيني من منحنى التوزيع الطبيعي.' } },
    { '@type': 'Question', name: 'ما هو إطار VIA لقوى الشخصية؟', acceptedAnswer: { '@type': 'Answer', text: 'طوّر إطار VIA لقوى الشخصية رائدا علم النفس الإيجابي د. مارتن سيليغمان ود. كريستوفر بيترسون. يُحدِّد هذا الإطار 24 سمة شخصية عالمية مجمّعة تحت 6 فضائل أساسية: الحكمة، والشجاعة، والإنسانية، والعدالة، والاعتدال، والتسامي. تم التحقق منه عبر الثقافات ويستخدمه الباحثون في أكثر من 190 دولة.' } },
    { '@type': 'Question', name: 'لماذا يُكمل الوالدان تقييم الشخصية وليس الطفل؟', acceptedAnswer: { '@type': 'Answer', text: 'تتغير الإدراكات الذاتية للأطفال — لا سيما في سن 6 إلى 13 عاماً — بسرعة وقد تكون غير متسقة. يعكس ملاحظة الوالدين المنظور الموضوعي لمن يرى الطفل كل يوم، مما يُنتج ملف شخصية أكثر استقراراً ودقة.' } },
  ],
}

export default function ManhajiyyaPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-16" lang="ar" dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      <nav className="text-sm text-[#6e6e73] mb-10">
        <Link href="/ar" className="hover:text-[#1d1d1f]">الرئيسية</Link>
        <span className="mx-2">›</span>
        <span className="text-[#1d1d1f]">المنهجية</span>
      </nav>

      <div className="mb-12">
        <p className="text-sm font-semibold text-[#4F46E5] uppercase tracking-wide mb-3">المنهجية</p>
        <h1 className="text-4xl font-bold text-[#1d1d1f] mb-4 tracking-tight">كيف يعمل التقييم التكيفي في Eduentry</h1>
        <p className="text-xl text-[#6e6e73] leading-relaxed">
          يستخدم Eduentry منهجيتين مستقلتين: تقييم تكيفي قائم على <strong className="text-[#1d1d1f]">نظرية الاستجابة للبند</strong> للكفاءات الأكاديمية؛ واستبيان مراقبة الوالدين المستند إلى إطار <strong className="text-[#1d1d1f]">VIA لقوى الشخصية</strong> لسمات الشخصية. كل منهما يجيب على سؤال مختلف.
        </p>
      </div>

      {/* Methodology switcher cards */}
      <div className="grid sm:grid-cols-2 gap-4 mb-14">
        <div className="rounded-2xl border-2 border-[#4F46E5] bg-[#eef2ff] p-6">
          <p className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider mb-2">المنهجية 1</p>
          <h2 className="text-lg font-bold text-[#1d1d1f] mb-2">التقييم الأكاديمي IRT</h2>
          <p className="text-sm text-[#6e6e73] leading-relaxed">درجة أكاديمية تقديرية تُحسب من أسئلة تكيفية ونموذج 2PL IRT، على مقياس متوسطه 100 وانحرافه المعياري 15.</p>
        </div>
        <div className="rounded-2xl border-2 border-violet-300 bg-violet-50 p-6">
          <p className="text-xs font-bold text-violet-600 uppercase tracking-wider mb-2">المنهجية 2</p>
          <h2 className="text-lg font-bold text-[#1d1d1f] mb-2">تقييم VIA لقوى الشخصية</h2>
          <p className="text-sm text-[#6e6e73] leading-relaxed">تحديد 24 سمة شخصية عالمية عبر استبيان مراقبة الوالدين — ترتيب القوى بدلاً من درجة واحدة.</p>
        </div>
      </div>

      <div className="prose prose-gray max-w-none space-y-12">

        {/* ── METHODOLOGY 1 ── */}
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider bg-[#eef2ff] border border-[#c7d2fe] rounded-full px-3 py-1">المنهجية 1 — التقييم الأكاديمي IRT</span>
        </div>

        {/* Adaptive Testing */}
        <section>
          <h2 className="text-2xl font-bold text-[#1d1d1f] mb-4">التقييم التكيفي</h2>
          <p className="text-[#6e6e73] leading-relaxed mb-4">
            على عكس الاختبار الثابت حيث يُجيب جميع الأطفال على نفس الأسئلة، يتكيف Eduentry في الوقت الفعلي.
            بعد كل إجابة، يُحدّث النظام تقديره لمستوى كفاءة الطفل ويختار السؤال التالي لتوفير أقصى دقة للقياس عند هذا المستوى.
          </p>
          <p className="text-[#6e6e73] leading-relaxed mb-4">
            الطفل الذي يُجيب بشكل صحيح يحصل على أسئلة أصعب، والطفل الذي يواجه صعوبة يحصل على أسئلة أسهل. وهكذا يُقضى وقت أقل في أسئلة سهلة جداً أو صعبة جداً.
          </p>
          <div className="bg-[#eef2ff] border border-[#c7d2fe] rounded-2xl p-6">
            <p className="text-sm font-semibold text-[#4F46E5] mb-2">الميزة الرئيسية</p>
            <p className="text-[#1d1d1f] text-sm leading-relaxed">
              لأن الأسئلة تبقى قريبة من مستوى الطفل، يعطي الاختبار القصير فكرة مفيدة. ومع ذلك فإن 15 سؤالاً لكل مادة تعطي تقديراً وليس قياساً دقيقاً.
            </p>
          </div>
        </section>

        {/* IRT */}
        <section>
          <h2 className="text-2xl font-bold text-[#1d1d1f] mb-4">نظرية الاستجابة للبند (IRT)</h2>
          <p className="text-[#6e6e73] leading-relaxed mb-4">
            يستخدم Eduentry <strong className="text-[#1d1d1f]">النموذج اللوجستي ثنائي المعلمة (2PL IRT)</strong>، وهو نموذج إحصائي شائع في القياس التعليمي. نحن من نحدد قيم الصعوبة والتمييز وفق مستويات الصعوبة العشرة لدينا، ولم تُحسب من إجابات مجموعة كبيرة من الطلاب.
          </p>
          <p className="text-[#6e6e73] leading-relaxed mb-4">كل سؤال له معلمتان:</p>
          <ul className="space-y-3 mb-4">
            <li className="flex gap-3">
              <span className="w-2 h-2 rounded-full bg-[#4F46E5] mt-2 flex-shrink-0" />
              <span className="text-[#6e6e73]"><strong className="text-[#1d1d1f]">الصعوبة (b)</strong> — مستوى الكفاءة الذي يكون عنده الطفل عنده 50% احتمال للإجابة الصحيحة.</span>
            </li>
            <li className="flex gap-3">
              <span className="w-2 h-2 rounded-full bg-[#4F46E5] mt-2 flex-shrink-0" />
              <span className="text-[#6e6e73]"><strong className="text-[#1d1d1f]">التمييز (a)</strong> — مدى تمييز السؤال للأطفال الذين هم أقل وأعلى مستوى بقليل من حد الصعوبة.</span>
            </li>
          </ul>
          <p className="text-[#6e6e73] leading-relaxed">
            يستخدم تقدير الكفاءة <strong className="text-[#1d1d1f]">تقدير Maximum A Posteriori (MAP)</strong> مع توزيع أولي طبيعي معياري. بعد كل إجابة، يتم تحديث التوزيع اللاحق للكفاءة عبر نظرية Bayes، ويُؤخذ تقدير MAP كتقدير حالي للكفاءة.
          </p>
        </section>

        {/* Scoring Scale */}
        <section>
          <h2 className="text-2xl font-bold text-[#1d1d1f] mb-4">مقياس الدرجات</h2>
          <p className="text-[#6e6e73] leading-relaxed mb-6">
            تُحوَّل تقديرات الكفاءة (θ) إلى مقياس <strong className="text-[#1d1d1f]">متوسطه 100 وانحرافه المعياري 15</strong>. وتستخدم اختبارات مثل CAT4 أيضاً مقياساً متوسطه 100، لكن هذا لا يعني أن الدرجات قابلة للتبادل. لا تستند درجات Eduentry إلى عينة وطنية من الأطفال، وتتراوح بين 70 و130.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#d2d2d7]">
                  <th className="text-right py-3 px-4 font-semibold text-[#1d1d1f]">نطاق الدرجة</th>
                  <th className="text-right py-3 px-4 font-semibold text-[#1d1d1f]">التصنيف</th>
                  <th className="text-right py-3 px-4 font-semibold text-[#1d1d1f]">المئيني</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5f5f7]">
                <tr className="bg-emerald-50">
                  <td className="py-3 px-4 font-semibold text-emerald-700">120+</td>
                  <td className="py-3 px-4 text-emerald-700">استثنائي</td>
                  <td className="py-3 px-4 text-[#6e6e73]">المئيني 90+</td>
                </tr>
                <tr className="bg-blue-50">
                  <td className="py-3 px-4 font-semibold text-blue-700">110-119</td>
                  <td className="py-3 px-4 text-blue-700">أعلى من المتوسط</td>
                  <td className="py-3 px-4 text-[#6e6e73]">المئيني 75-90</td>
                </tr>
                <tr className="bg-[#eef2ff]">
                  <td className="py-3 px-4 font-semibold text-[#4F46E5]">95-109</td>
                  <td className="py-3 px-4 text-[#4F46E5]">في المتوسط</td>
                  <td className="py-3 px-4 text-[#6e6e73]">المئيني 37-73</td>
                </tr>
                <tr className="bg-amber-50">
                  <td className="py-3 px-4 font-semibold text-amber-700">85-94</td>
                  <td className="py-3 px-4 text-amber-700">دون المتوسط</td>
                  <td className="py-3 px-4 text-[#6e6e73]">المئيني 16-37</td>
                </tr>
                <tr className="bg-red-50">
                  <td className="py-3 px-4 font-semibold text-red-700">أقل من 85</td>
                  <td className="py-3 px-4 text-red-700">يحتاج دعماً</td>
                  <td className="py-3 px-4 text-[#6e6e73]">أقل من المئيني 16</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#6e6e73] mt-3">
            الترتيبات المئينية تقديرات محسوبة من منحنى التوزيع الطبيعي، وليست من نتائج أطفال أجروا الاختبار.
          </p>
        </section>

        {/* International Benchmarks */}
        <section>
          <h2 className="text-2xl font-bold text-[#1d1d1f] mb-4">مقارنة تقريبية مع أنظمة تعليمية أخرى</h2>
          <p className="text-[#6e6e73] leading-relaxed mb-6">
            يضيف التقرير ملاحظة قصيرة لأربعة أنظمة تعليمية حسب نطاق الدرجة الكلية. هذه الملاحظات فكرة تقريبية فقط، وليست نتائج محوّلة من الاختبارات الرسمية.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                flag: '🇬🇧',
                name: 'المنهج الوطني البريطاني',
                detail: 'ما قد يشير إليه نطاق الدرجة مقارنةً بالمتوقع لعمر الطفل. وهو ليس تقييماً رسمياً من المعلم ولا نتيجة لاختبار 11+.',
                color: 'border-blue-100 bg-blue-50',
              },
              {
                flag: '🇺🇸',
                name: 'مستويات الصفوف الأمريكية',
                detail: 'ما قد يشير إليه نطاق الدرجة مقارنةً بمستوى الصف. ولا يستند إلى اختبارات الولايات أو نتائج NWEA MAP.',
                color: 'border-violet-100 bg-violet-50',
              },
              {
                flag: '🌍',
                name: 'PISA (OECD)',
                detail: 'يختبر PISA عينات من الطلاب في سن 15 عاماً ولا يمنح درجات للأطفال كلٍّ على حدة. لذلك فإن الملاحظة في التقرير مقارنة تقريبية فقط.',
                color: 'border-emerald-100 bg-emerald-50',
              },
              {
                flag: '🎓',
                name: 'برنامج IB',
                detail: 'فكرة عامة بشأن برامج IB. ولا تغني عن قرار القبول في المدرسة.',
                color: 'border-amber-100 bg-amber-50',
              },
            ].map(({ flag, name, detail, color }) => (
              <div key={name} className={`rounded-2xl border p-5 ${color}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{flag}</span>
                  <h3 className="font-semibold text-[#1d1d1f] text-sm">{name}</h3>
                </div>
                <p className="text-sm text-[#6e6e73] leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What you learn */}
        <section>
          <h2 className="text-2xl font-bold text-[#1d1d1f] mb-4">ما ستتعلمه من النتائج</h2>
          <ul className="space-y-4 mb-6">
            {[
              { title: 'الدرجة المعيارية وفئة الأداء', desc: 'درجة على مقياس متوسط 100 والانحراف المعياري 15، مصنفة في إحدى الفئات الخمس: يحتاج دعماً (70-84)، دون المتوسط (85-94)، في المتوسط (95-109)، أعلى من المتوسط (110-119)، أو استثنائي (120+).' },
              { title: 'الترتيب المئيني التقديري', desc: 'موقع الدرجة على منحنى التوزيع الطبيعي بمتوسط 100 (مثلاً أعلى 10% أو أعلى 25%). وهو ليس ترتيباً بين طلاب حقيقيين.' },
              { title: 'التفاصيل لكل مادة', desc: 'درجات وفئات أداء فردية للغة العربية والرياضيات والتفكير اللفظي والتفكير غير اللفظي.' },
              { title: 'مقارنة تقريبية مع أنظمة أخرى', desc: 'ملاحظات قصيرة وتقريبية للمنهج الوطني البريطاني ومستويات الصفوف الأمريكية وPISA وIB.' },
              { title: 'توصيات شخصية من الذكاء الاصطناعي', desc: 'توصيات دراسية محددة بناءً على ملف أداء الطالب، تُبرز المجالات الأكثر احتمالاً لتحسين الدرجة الإجمالية.' },
            ].map(({ title, desc }) => (
              <li key={title} className="flex gap-3">
                <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-[#eef2ff] flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-[#4F46E5] block" />
                </span>
                <span className="text-[#6e6e73] leading-relaxed">
                  <strong className="text-[#1d1d1f]">{title}</strong> — {desc}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-[#6e6e73]">
            هل تريد رؤية كل ذلك في صفحة واحدة؟{' '}
            <Link href="/ar/taqrir-namudhaji" className="text-[#4F46E5] hover:underline font-medium">اطّلع على التقرير النموذجي ←</Link>
          </p>
        </section>

        {/* المواد المُقيَّمة */}
        <section>
          <h2 className="text-2xl font-bold text-[#1d1d1f] mb-4">المواد المُقيَّمة</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: 'اللغة العربية', icon: '📚', detail: 'الفهم القرائي، والقواعد، والمفردات، والإملاء، وأعراف اللغة المكتوبة.' },
              { name: 'الرياضيات', icon: '🔢', detail: 'الحساب، والجبر، والهندسة، والإحصاء، وحل المسائل الرياضية.' },
              { name: 'التفكير اللفظي', icon: '💬', detail: 'التماثلات اللفظية، والتصنيف، والمتسلسلات المنطقية، وحل المسائل القائمة على اللغة.' },
              { name: 'التفكير غير اللفظي', icon: '🔷', detail: 'التعرف على الأنماط، والتفكير المكاني، واستكمال المصفوفات، والمنطق البصري.' },
            ].map(({ name, icon, detail }) => (
              <div key={name} className="bg-[#f5f5f7] rounded-2xl border border-[#d2d2d7] p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{icon}</span>
                  <h3 className="font-semibold text-[#1d1d1f]">{name}</h3>
                </div>
                <p className="text-sm text-[#6e6e73] leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── METHODOLOGY 2 ── */}
        <div className="flex items-center gap-3 pt-4">
          <span className="text-xs font-bold text-violet-600 uppercase tracking-wider bg-violet-50 border border-violet-200 rounded-full px-3 py-1">المنهجية 2 — تقييم VIA لقوى الشخصية</span>
        </div>

        {/* منهجية تقييم الشخصية */}
        <section>
          <h2 className="text-2xl font-bold text-[#1d1d1f] mb-4">منهجية تقييم الشخصية</h2>
          <p className="text-[#6e6e73] leading-relaxed mb-4">
            يستخدم تقييم قوى الشخصية نهجاً مختلفاً جوهرياً عن تقييم IRT الأكاديمي التكيفي. بدلاً من قياس المعرفة والتفكير، يُقيّم سمات شخصية الطفل من خلال <strong className="text-[#1d1d1f]">ملاحظة الوالدين المنظّمة</strong> — يملؤها الشخص البالغ الذي يرى الطفل يومياً.
          </p>

          <h3 className="text-lg font-bold text-[#1d1d1f] mb-3 mt-6">إطار VIA لقوى الشخصية</h3>
          <p className="text-[#6e6e73] leading-relaxed mb-4">
            يرتكز التقييم على إطار VIA لقوى الشخصية، الذي طوّره رائدا علم النفس الإيجابي د. مارتن سيليغمان ود. كريستوفر بيترسون. يُحدِّد هذا الإطار 24 سمة شخصية عالمية مجمّعة تحت 6 فضائل أساسية: الحكمة، والشجاعة، والإنسانية، والعدالة، والاعتدال، والتسامي. وقد تم التحقق منه عبر الثقافات ويستخدمه الباحثون في أكثر من 190 دولة.
          </p>

          <h3 className="text-lg font-bold text-[#1d1d1f] mb-3 mt-6">تصميم استبيان أولياء الأمور</h3>
          <p className="text-[#6e6e73] leading-relaxed mb-4">
            يُكمل أولياء الأمور استبياناً قصيراً قائماً على الملاحظة بتقييمات من 1 إلى 5 نجوم للسلوكيات التي يرونها في أطفالهم كل يوم. لا يشارك الطفل مباشرةً. هذا التصميم مقصود: تتغير الإدراكات الذاتية للأطفال بسرعة، وتوفر ملاحظة الوالدين أساساً أكثر استقراراً — لا سيما للأطفال من 6 إلى 13 عاماً.
          </p>
          <p className="text-[#6e6e73] leading-relaxed mb-4">
            تُعايَر الأسئلة وفق المرحلة التطورية للطفل. أربع فئات عمرية تُطابق المفردات والسمات المُقيَّمة مع كيفية تطور الشخصية في كل مرحلة:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            {([
              { tier: 'مبتدئ', age: '6–9', traits: '12 سمة', questions: '24 سؤال', color: 'bg-blue-50 border-blue-200 text-blue-700' },
              { tier: 'متوسط', age: '10–13', traits: '15 سمة', questions: '30 سؤال', color: 'bg-green-50 border-green-200 text-green-700' },
              { tier: 'مراهق', age: '14–17', traits: '20 سمة', questions: '40 سؤال', color: 'bg-purple-50 border-purple-200 text-purple-700' },
              { tier: 'شاب', age: '18–20', traits: '24 سمة', questions: '48 سؤال', color: 'bg-orange-50 border-orange-200 text-orange-700' },
            ] as const).map((t) => (
              <div key={t.tier} className={`rounded-xl border p-3 text-center ${t.color}`}>
                <p className="font-bold text-sm mb-0.5">{t.tier}</p>
                <p className="text-xs opacity-80">{t.age}</p>
                <p className="text-xs mt-1">{t.traits}</p>
                <p className="text-xs">{t.questions}</p>
              </div>
            ))}
          </div>

          <h3 className="text-lg font-bold text-[#1d1d1f] mb-3 mt-6">ما ينتجه التقرير</h3>
          <p className="text-[#6e6e73] leading-relaxed mb-4">
            على خلاف التقييم الأكاديمي، لا ينتج تقرير الشخصية درجةً معياريةً واحدة. بدلاً من ذلك، يُرتِّب السمات بالنسبة لبعضها ويُولِّد:
          </p>
          <ul className="space-y-3 mb-4">
            <li className="flex gap-3">
              <span className="w-2 h-2 rounded-full bg-[#4F46E5] mt-2 flex-shrink-0" />
              <span className="text-[#6e6e73]"><strong className="text-[#1d1d1f]">أعلى 3 قوى مميزة</strong> — السمات التي يحصل فيها الطفل على أعلى الدرجات، وتمثّل مجالات التميز الطبيعي لديه.</span>
            </li>
            <li className="flex gap-3">
              <span className="w-2 h-2 rounded-full bg-[#4F46E5] mt-2 flex-shrink-0" />
              <span className="text-[#6e6e73]"><strong className="text-[#1d1d1f]">مجالان للنمو</strong> — السمات ذات أعلى إمكانية للتطوير، مُقدَّمة برفق دون تصوير سلبي.</span>
            </li>
            <li className="flex gap-3">
              <span className="w-2 h-2 rounded-full bg-[#4F46E5] mt-2 flex-shrink-0" />
              <span className="text-[#6e6e73]"><strong className="text-[#1d1d1f]">تمارين مدعومة بالذكاء الاصطناعي</strong> — أنشطة عملية مخصصة لملف القوى الفريد للطفل، يمكن ممارستها في المنزل.</span>
            </li>
          </ul>
          <p className="text-[#6e6e73]">
            هل تريد رؤية ملف الشخصية الخاص بطفلك؟{' '}
            <Link href="/ar/taqyim-al-shakhsiya" className="text-[#4F46E5] hover:underline font-medium">ابدأ تقييم الشخصية المجاني ←</Link>
          </p>
        </section>

        {/* الشفافية */}
        <section>
          <h2 className="text-2xl font-bold text-[#1d1d1f] mb-4">الشفافية</h2>
          <div className="space-y-4">
            <p className="text-[#6e6e73] leading-relaxed">
              Eduentry تقييم استرشادي مجاني. يساعدك على معرفة نقاط قوة طفلك والمجالات التي يحتاج فيها إلى تدريب.
            </p>
            <p className="text-[#6e6e73] leading-relaxed">
              الدرجات تقديرية. وهي مبنية على 15 سؤالاً لكل مادة، وليس على عينة وطنية من الأطفال، وقد تتغير إذا كان الطفل متعباً أو مشتتاً. تُنشأ الأسئلة بالذكاء الاصطناعي.
            </p>
            <p className="text-[#6e6e73] leading-relaxed">
              لا يغني Eduentry عن CAT4 أو GL Assessment أو WISC، ولا يمكن استبدال درجاته بدرجات هذه الاختبارات. وهو ليس اختبار ذكاء ولا يمكنه تشخيص صعوبات التعلم. قبل أي قرار مهم، تحدث إلى المدرسة أو إلى مختص.
            </p>
          </div>
        </section>

      </div>

      {/* Blog */}
      <div className="mt-16 mb-10">
        <h2 className="text-2xl font-bold text-[#1d1d1f] mb-6">من المدونة</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { href: '/ar/blog/cat4-dalil-shamil', label: 'دليل شامل لاختبار CAT4 في الإمارات', desc: 'هيكل الاختبار والمدارس التي تستخدمه وكيفية التحضير للحصول على أفضل النتائج.' },
            { href: '/ar/blog/staj-mubakir-tatawwur-mahni', label: 'التدريب المبكر وتطور الطفل', desc: 'لماذا التدريب في سن 14-16 يُحدث فرقاً جوهرياً في المسيرة المهنية المستقبلية.' },
          ].map(({ href, label, desc }) => (
            <Link key={href} href={href} className="group border border-[#d2d2d7] rounded-xl p-5 hover:border-[#4F46E5]/40 hover:bg-[#eef2ff]/40 transition-colors flex flex-col">
              <div className="font-semibold text-[#1d1d1f] text-sm leading-snug mb-2 group-hover:text-[#4F46E5] transition-colors">{label}</div>
              <div className="text-xs text-[#6e6e73] leading-relaxed">{desc}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-16 text-center bg-[#eef2ff] rounded-2xl border border-[#c7d2fe] p-10">
        <h2 className="text-2xl font-bold text-[#1d1d1f] mb-3">اعرف الترتيب المئيني لطفلك</h2>
        <p className="text-[#6e6e73] mb-6">تقييم مجاني · 6-17 عاماً · نتائج في ساعة واحدة</p>
        <Link href="/ar/auth/register" className="inline-block bg-[#4F46E5] text-white font-semibold px-8 py-3 rounded-xl hover:bg-[#4338CA] transition-colors">
          ابدأ التقييم المجاني
        </Link>
      </div>
    </main>
  )
}
