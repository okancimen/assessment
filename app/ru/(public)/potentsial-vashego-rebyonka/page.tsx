import type { Metadata } from 'next'
import { POTENTIAL_LANGUAGES } from '@/lib/page-alternates'
import Link from 'next/link'

const BASE_URL = 'https://eduentry.com'
const REGISTER_URL = '/ru/akademicheskaya-otsenka'

export const metadata: Metadata = {
  title: { absolute: 'Когнитивный уровень ребёнка: бесплатный тест | Eduentry' },
  description:
    'Узнайте, как ребёнок справляется с русским, математикой и логикой: бесплатный адаптивный тест, 60 вопросов, около 30–45 минут, приблизительные баллы.',
  keywords: [
    'каков когнитивный статус моего ребёнка',
    'академический уровень ребёнка среди сверстников',
    'тест когнитивного статуса ребёнка',
    'когнитивная оценка ребёнка',
    'бесплатный тест для детей',
    'тест потенциала ребёнка',
    'тест когнитивных способностей бесплатно',
    'академическая оценка ребёнка',
    'тест словесного мышления ребёнок',
    'адаптивный тест ребёнок',
    'бесплатный IQ тест ребёнок',
    'анализ успеваемости ребёнка',
  ],
  alternates: {
    canonical: `${BASE_URL}/ru/potentsial-vashego-rebyonka`,
    languages: POTENTIAL_LANGUAGES,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website',
    url: `${BASE_URL}/ru/potentsial-vashego-rebyonka`,
    siteName: 'Eduentry',
    title: 'Каков Когнитивный Статус Моего Ребёнка? — Бесплатная Академическая Оценка',
    description: 'Узнайте, как ребёнок справляется с русским, математикой и логикой: бесплатный адаптивный тест, 60 вопросов, около 30–45 минут, приблизительные баллы.',
    locale: 'ru_RU',
    images: [{ url: `${BASE_URL}/ru/opengraph-image`, width: 1200, height: 630, alt: 'Когнитивная оценка вашего ребёнка — Eduentry' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Каков Когнитивный Статус Моего Ребёнка? — Бесплатная Академическая Оценка',
    description: 'Узнайте, как ребёнок справляется с русским, математикой и логикой: бесплатный адаптивный тест, 60 вопросов, около 30–45 минут, приблизительные баллы.',
    images: [`${BASE_URL}/ru/opengraph-image`],
  },
}

const DOMAINS = [
  {
    icon: '📖',
    title: 'Чтение и Грамотность',
    desc: 'Понимание прочитанного, грамматика и словарный запас. Умение анализировать тексты и делать умозаключения.',
  },
  {
    icon: '📐',
    title: 'Математика и Числовое Мышление',
    desc: 'Арифметика, алгебра, геометрия и интерпретация данных. Числовое мышление, не зависящее от школьной программы.',
  },
  {
    icon: '🧠',
    title: 'Вербальное Мышление',
    desc: 'Аналогии, классификации и вербальная логика. Способность мыслить через язык и устанавливать связи.',
  },
  {
    icon: '🔷',
    title: 'Невербальное Пространственное Мышление',
    desc: 'Распознавание закономерностей, пространственное мышление и абстрактные матрицы. Наиболее критически важная когнитивная область для STEM.',
  },
]

const SCIENCE_POINTS = [
  {
    title: 'Компьютерное Адаптивное Тестирование (CAT)',
    desc: 'Сложность каждого вопроса зависит от предыдущих ответов. После верного ответа вопрос сложнее, после ошибки — легче. По каждому предмету 15 вопросов.',
  },
  {
    title: 'Двухпараметрическая Логистическая Модель IRT (2PL)',
    desc: 'Балл рассчитывается по теории ответа на задание (2PL) на основе ответов и сложности вопросов. Он говорит больше, чем простое число верных ответов, но это приблизительная оценка, а не точное измерение.',
  },
  {
    title: 'Глобальная Стандартная Шкала',
    desc: 'Шкала со средним 100 и стандартным отклонением 15. Баллы приблизительные: они не основаны на национальной или международной выборке детей и не заменяют результаты официальных тестов.',
  },
]

const FAQS = [
  {
    q: 'Что показывает оценка когнитивного статуса моего ребёнка?',
    a: 'Оценка охватывает четыре области: русский язык, математику, вербальное и невербальное мышление. По каждой даётся приблизительный балл по шкале со средним 100 и процентиль. Процентиль рассчитан по стандартной нормальной кривой; это не рейтинг среди реальных учеников.',
  },
  {
    q: 'Отражают ли школьные оценки реальный потенциал ребёнка?',
    a: 'Не всегда. Оценки в основном показывают то, чему учили в классе. Рассуждение и поиск закономерностей проверяются в школе реже. Поэтому школьные оценки и результаты этого теста могут различаться, и полезно смотреть на то и другое.',
  },
  {
    q: 'Является ли оценка бесплатной?',
    a: 'Да, полностью бесплатная. Нет ни платы, ни подписки, и начать можно без регистрации. Чтобы увидеть полный отчёт, нужен бесплатный аккаунт.',
  },
  {
    q: 'Сколько времени занимает тест?',
    a: 'Около 10 минут на предмет, всего 30–45 минут. Тест сохраняется, и ребёнок может продолжить с того места, где остановился.',
  },
  {
    q: 'Для какой возрастной группы предназначен тест?',
    a: 'Предназначен для детей в возрасте 6–17 лет. Система автоматически калибруется для каждой возрастной группы; вопросы адаптируются к уровню ребёнка.',
  },
  {
    q: 'Что показывает отчёт?',
    a: 'В отчёте есть приблизительные баллы и процентили по четырём областям, самая сильная область, то, над чем стоит поработать в первую очередь, и советы, подготовленные ИИ. Не стоит принимать решения, например о выборе школы, только на его основе.',
  },
  {
    q: 'Чем этот тест отличается от школьных экзаменов?',
    a: 'Школьные экзамены проверяют знания по конкретной программе. Этот тест включает русский язык и математику, а также вербальное и невербальное мышление. Вопросы становятся легче или сложнее в зависимости от ответов.',
  },
  {
    q: 'У ребёнка высокий пространственный IQ, но плохие оценки — это нормально?',
    a: 'Да, так бывает. Пространственное мышление мало отражается в школьных оценках. Если разница большая или вас беспокоит, поговорите с учителем.',
  },
  {
    q: 'Могу ли я поделиться результатами со школой?',
    a: 'Да. Отчёт можно показать учителю: это хорошая отправная точка для разговора о сильных и слабых сторонах. Уточните, что это ориентировочная оценка, пройденная дома, а не официальный результат.',
  },
  {
    q: 'Выявляет ли тест одарённость или особые таланты?',
    a: 'Нет. Этот тест не может установить одарённость, а также выявить дислексию, дискалькулию или СДВГ. Высокий балл может быть хорошим поводом поговорить со школой. Для официального результата нужна оценка специалиста.',
  },
]

const PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${BASE_URL}/ru/potentsial-vashego-rebyonka#webpage`,
  url: `${BASE_URL}/ru/potentsial-vashego-rebyonka`,
  name: 'Каков Когнитивный Статус Моего Ребёнка? — Бесплатная Академическая Оценка',
  description: 'Узнайте, как ребёнок справляется с русским, математикой и логикой: бесплатный адаптивный тест, 60 вопросов, около 30–45 минут, приблизительные баллы.',
  inLanguage: 'ru',
  isPartOf: { '@type': 'WebSite', '@id': `${BASE_URL}/#website` },
}

const SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${BASE_URL}/ru/potentsial-vashego-rebyonka#service`,
  name: 'Когнитивная Оценка Ребёнка',
  description: 'Бесплатная адаптивная оценка для детей 6–17 лет: русский язык, математика, вербальное и невербальное мышление.',
  provider: { '@type': 'Organization', name: 'Eduentry', url: BASE_URL },
  url: `${BASE_URL}/ru/potentsial-vashego-rebyonka`,
  inLanguage: 'ru',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'RUB', availability: 'https://schema.org/InStock' },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Главная', item: `${BASE_URL}/ru` },
    { '@type': 'ListItem', position: 2, name: 'Потенциал Вашего Ребёнка', item: `${BASE_URL}/ru/potentsial-vashego-rebyonka` },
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
  { href: '/ru/blog/besplatny-akademichesky-test-silnye-slabye-storony-rebenka', tag: 'Оценка', title: 'Бесплатный Академический Тест: Узнайте Реальный Когнитивный Статус Ребёнка Менее чем за Час' },
  { href: '/ru/blog/obnaruzhit-skrytye-talenty-rebyonka-rukovodstvo-roditelej', tag: 'Руководство', title: 'Обнаружить Скрытые Таланты Ребёнка: Современное Руководство для Родителей' },
  { href: '/ru/blog/silnye-slabye-storony-rebenka-podgotovka-k-sredney-shkole', tag: 'Руководство', title: 'Когнитивный Статус Ребёнка: Подготовка к Средней Школе' },
]

export default function PotentsialVashegoRebyonkaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      <div className="bg-[#0a0a0a] text-white text-center py-2 text-xs font-medium tracking-wide">
        <span className="opacity-60">Работает на</span>{' '}
        <span className="font-semibold">Magenta Networks Pte Ltd</span>
        <span className="opacity-60"> (Сингапур)</span>
      </div>

      <section className="bg-gradient-to-b from-[#f5f3ff] to-white pt-20 pb-16 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-xs font-semibold text-indigo-700 uppercase tracking-wider">Бесплатная Когнитивная Оценка</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Откройте Истинный<br />
            <span className="text-indigo-600">Когнитивный Статус</span><br />
            Вашего Ребёнка
          </h1>

          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            60 вопросов по четырём областям, сложность которых подстраивается под ответы ребёнка. Вы получите бесплатный отчёт о сильных сторонах и о том, над чем стоит поработать. Баллы приблизительные.
          </p>

          <Link
            href={REGISTER_URL}
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base px-8 py-4 rounded-xl transition-colors shadow-lg shadow-indigo-200"
          >
            Оценить Когнитивный Потенциал (Бесплатно)
          </Link>

          <p className="mt-4 text-xs text-gray-500">
            Бесплатно &nbsp;•&nbsp; Начните без регистрации &nbsp;•&nbsp; Около 30–45 минут
          </p>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-white py-5 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: '📊', label: 'Адаптивные вопросы', sub: 'Теория ответа на задание (IRT)' },
            { icon: '🇸🇬', label: 'Magenta Networks', sub: 'Зарегистрирован в Сингапуре' },
            { icon: '🤖', label: 'Claude AI (Anthropic)', sub: 'Адаптивный механизм тестирования' },
            { icon: '🔒', label: 'Соответствие GDPR', sub: 'Конфиденциальность данных учащихся' },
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
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Каков когнитивный статус моего ребёнка?</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Тест охватывает четыре области:</strong> русский язык, математику, вербальное и невербальное мышление. По каждой даётся приблизительный балл по шкале со средним 100 и процентиль. Это не рейтинг среди реальных учеников.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Школьные оценки в основном показывают то, чему учили в классе. Этот тест проверяет и умение рассуждать, поэтому картина может отличаться. Лучше учитывать и то и другое.
          </p>
          <Link
            href={REGISTER_URL}
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
          >
            Начать бесплатную оценку →
          </Link>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#f9f8ff]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Что мы оцениваем?</h2>
            <p className="text-gray-500 text-base">Четыре области, по каждой — свой приблизительный балл и процентиль.</p>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Научная основа Eduentry</h2>
            <p className="text-gray-500 text-base">Почему это отличается от обычных тестов и анкет?</p>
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
            Тесты вроде CAT4 и NWEA MAP стандартизируют на больших группах учеников. Eduentry — бесплатная ориентировочная оценка: она их не заменяет, и её баллы нельзя приравнивать к их баллам.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#f9f8ff]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Пример Отчёта: Профиль по Четырём Областям</h2>
          <p className="text-gray-500 text-base mb-10">По завершении теста родители получают подробный отчёт с приблизительными баллами и процентилями по четырём областям.</p>

          <Link href="/ru/primer-otcheta" className="block group">
            <div className="border-2 border-indigo-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:border-indigo-300 transition-all bg-gradient-to-br from-indigo-50 to-white">
              <div className="bg-indigo-600 px-6 py-4 text-left">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-bold text-sm">Профиль по Четырём Областям</p>
                    <p className="text-indigo-200 text-xs mt-0.5">Eduentry · Отчёт о Когнитивной Оценке</p>
                  </div>
                  <div className="bg-white/20 rounded-lg px-3 py-1">
                    <p className="text-white text-xs font-semibold">PDF</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[
                    { label: 'Чтение и Грамотность', score: '105', pct: '63-й Процентиль' },
                    { label: 'Математика и Числовое', score: '112', pct: '79-й Процентиль' },
                    { label: 'Вербальное Мышление', score: '118', pct: '88-й Процентиль' },
                    { label: 'Пространственное Мышление', score: '124', pct: '95-й Процентиль' },
                  ].map((item) => (
                    <div key={item.label} className="bg-white border border-gray-100 rounded-xl p-4 text-left shadow-sm">
                      <p className="text-[11px] text-gray-500 mb-1">{item.label}</p>
                      <p className="text-2xl font-extrabold text-indigo-600">{item.score}</p>
                      <p className="text-[11px] font-semibold text-green-600 mt-0.5">{item.pct}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-indigo-50 rounded-xl p-4 text-left">
                  <p className="text-xs font-bold text-indigo-900 mb-1">🏆 Наиболее Сильная Область: Пространственное Мышление</p>
                  <p className="text-xs text-indigo-700 leading-relaxed">Ребёнок из примера заметно выше среднего значения шкалы в поиске закономерностей и пространственном мышлении.</p>
                </div>
                <p className="text-indigo-600 text-sm font-semibold mt-4 group-hover:underline">Посмотреть полный пример отчёта →</p>
              </div>
            </div>
          </Link>

          <div className="mt-10">
            <Link
              href={REGISTER_URL}
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base px-8 py-4 rounded-xl transition-colors shadow-lg shadow-indigo-200"
            >
              Оценить Когнитивный Потенциал (Бесплатно)
            </Link>
            <p className="mt-3 text-xs text-gray-500">Бесплатно &nbsp;•&nbsp; Начните без регистрации &nbsp;•&nbsp; Около 30–45 минут</p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Часто Задаваемые Вопросы</h2>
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
          <h2 className="text-xl font-bold text-gray-900 mb-6">Связанные Руководства</h2>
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
          Начать бесплатную оценку →
        </Link>
      </div>
    </>
  )
}
