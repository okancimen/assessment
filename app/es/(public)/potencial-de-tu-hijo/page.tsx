import type { Metadata } from 'next'
import { POTENTIAL_LANGUAGES } from '@/lib/page-alternates'
import Link from 'next/link'

const BASE_URL = 'https://eduentry.com'
const REGISTER_URL = '/es/evaluacion-academica'

export const metadata: Metadata = {
  title: 'Estatus cognitivo de tu hijo: evaluación gratuita',
  description:
    'Descubre cómo va tu hijo en lengua, matemáticas y razonamiento con un test adaptativo gratuito. 60 preguntas, unos 30–45 minutos, puntuaciones estimadas.',
  keywords: [
    'cuál es el estatus cognitivo de mi hijo',
    'posición académica de mi hijo entre sus pares',
    'test de estatus cognitivo infantil',
    'evaluación cognitiva infantil',
    'test gratuito para niños',
    'test de potencial infantil',
    'test de habilidad cognitiva gratuito',
    'evaluación académica infantil',
    'test de razonamiento verbal niños',
    'test adaptativo niños',
    'test de inteligencia infantil gratuito',
    'comparativa norma internacional',
    'análisis de notas escolares niños',
  ],
  alternates: {
    canonical: `${BASE_URL}/es/potencial-de-tu-hijo`,
    languages: POTENTIAL_LANGUAGES,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website',
    url: `${BASE_URL}/es/potencial-de-tu-hijo`,
    siteName: 'Eduentry',
    title: '¿Cuál es el Estatus Cognitivo de mi Hijo? — Evaluación Académica Gratuita',
    description:
      'Descubre cómo va tu hijo en lengua, matemáticas y razonamiento con un test adaptativo gratuito. 60 preguntas, unos 30–45 minutos, puntuaciones estimadas.',
    locale: 'es_ES',
    images: [{ url: `${BASE_URL}/es/opengraph-image`, width: 1200, height: 630, alt: 'Evaluación Cognitiva de tu Hijo — Eduentry' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '¿Cuál es el Estatus Cognitivo de mi Hijo? — Evaluación Académica Gratuita',
    description:
      'Descubre cómo va tu hijo en lengua, matemáticas y razonamiento con un test adaptativo gratuito. 60 preguntas, unos 30–45 minutos, puntuaciones estimadas.',
    images: [`${BASE_URL}/es/opengraph-image`],
  },
}

const DOMAINS = [
  {
    icon: '📖',
    title: 'Lectura y Alfabetización',
    desc: 'Comprensión lectora, gramática y vocabulario. Habilidad para analizar textos y realizar inferencias.',
  },
  {
    icon: '📐',
    title: 'Matemáticas y Razonamiento Numérico',
    desc: 'Aritmética, álgebra, geometría e interpretación de datos. Razonamiento numérico independiente del currículo.',
  },
  {
    icon: '🧠',
    title: 'Razonamiento Verbal',
    desc: 'Analogías, clasificaciones y lógica verbal. Capacidad de pensar a través del lenguaje y establecer relaciones.',
  },
  {
    icon: '🔷',
    title: 'Razonamiento Espacial No Verbal',
    desc: 'Reconocimiento de patrones, razonamiento espacial y matrices abstractas. El dominio más crítico para STEM.',
  },
]

const SCIENCE_POINTS = [
  {
    title: 'Test Adaptativo por Computadora (CAT)',
    desc: 'La dificultad de cada pregunta depende de las respuestas anteriores. Si acierta, la siguiente es más difícil; si falla, más fácil. Hay 15 preguntas por materia.',
  },
  {
    title: 'Modelo Logístico de 2 Parámetros IRT (2PL)',
    desc: 'La puntuación se calcula con la Teoría de Respuesta al Ítem (2PL) a partir de las respuestas y de la dificultad de las preguntas. Dice más que un simple recuento de aciertos, pero es una estimación, no una medida exacta.',
  },
  {
    title: 'Escala Estándar Global',
    desc: 'Una escala con media 100 y desviación típica 15. Las puntuaciones son estimaciones: no se basan en una muestra nacional ni internacional de niños y no son intercambiables con resultados oficiales.',
  },
]

const FAQS = [
  {
    q: '¿Qué muestra la evaluación del estatus cognitivo de mi hijo?',
    a: 'La evaluación cubre cuatro áreas: lengua, matemáticas, razonamiento verbal y razonamiento no verbal. En cada una da una puntuación estimada, en una escala con media 100, y un percentil. El percentil se calcula con una curva normal estándar; no es una clasificación entre alumnos reales.',
  },
  {
    q: '¿Las notas escolares muestran el verdadero potencial de mi hijo?',
    a: 'No siempre. Las notas muestran sobre todo lo que se ha enseñado en clase. Habilidades como el razonamiento o el reconocimiento de patrones aparecen menos en los exámenes. Por eso las notas y este test pueden dar resultados distintos, y conviene mirar ambos.',
  },
  {
    q: '¿La evaluación es gratuita?',
    a: 'Sí, es totalmente gratuita. No hay tarifas ni suscripción y puedes empezar sin crear una cuenta. Para ver el informe completo necesitas una cuenta gratuita.',
  },
  {
    q: '¿Cuánto tiempo dura el test?',
    a: 'Unos 10 minutos por materia y entre 30 y 45 minutos en total. El test se guarda y tu hijo puede continuar donde lo dejó.',
  },
  {
    q: '¿Para qué grupo de edad es adecuado?',
    a: 'Adecuado para niños de 6 a 17 años. El sistema se calibra automáticamente para cada grupo de edad; las preguntas se adaptan al nivel del niño.',
  },
  {
    q: '¿Qué me dice el informe?',
    a: 'El informe incluye puntuaciones y percentiles estimados en cuatro áreas, el área más fuerte, la que conviene practicar primero y sugerencias generadas con IA. No debe ser la única base para decisiones como la elección de colegio.',
  },
  {
    q: '¿En qué se diferencia este test de los exámenes escolares?',
    a: 'Los exámenes escolares miden lo aprendido en un currículo concreto. Este test incluye lengua y matemáticas y también razonamiento verbal y no verbal. Las preguntas se vuelven más fáciles o más difíciles según las respuestas.',
  },
  {
    q: 'Mi hijo tiene una inteligencia espacial alta pero malas notas. ¿Es normal?',
    a: 'Sí, puede ocurrir. El razonamiento espacial se refleja poco en las notas escolares. Si la diferencia es grande o te preocupa, habla con su profesor.',
  },
  {
    q: '¿Puedo compartir los resultados con la escuela?',
    a: 'Sí. Puedes compartir el informe con el profesorado: es un buen punto de partida para hablar de puntos fuertes y débiles. Explica que es una evaluación orientativa hecha en casa, no un resultado oficial.',
  },
  {
    q: '¿Identifica la superdotación o los talentos especiales?',
    a: 'No. Este test no puede diagnosticar la superdotación ni condiciones como la dislexia, la discalculia o el TDAH. Una puntuación alta puede ser un buen motivo para hablar con el colegio. Para un resultado formal hace falta la evaluación de un profesional.',
  },
]

const PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${BASE_URL}/es/potencial-de-tu-hijo#webpage`,
  url: `${BASE_URL}/es/potencial-de-tu-hijo`,
  name: '¿Cuál es el Estatus Cognitivo de mi Hijo? — Evaluación Académica Gratuita',
  description: 'Descubre cómo va tu hijo en lengua, matemáticas y razonamiento con un test adaptativo gratuito. 60 preguntas, unos 30–45 minutos, puntuaciones estimadas.',
  inLanguage: 'es',
  isPartOf: { '@type': 'WebSite', '@id': `${BASE_URL}/#website` },
}

const SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${BASE_URL}/es/potencial-de-tu-hijo#service`,
  name: 'Evaluación Cognitiva Infantil',
  description: 'Evaluación adaptativa gratuita para niños de 6 a 17 años: lengua, matemáticas, razonamiento verbal y no verbal.',
  provider: { '@type': 'Organization', name: 'Eduentry', url: BASE_URL },
  url: `${BASE_URL}/es/potencial-de-tu-hijo`,
  inLanguage: 'es',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${BASE_URL}/es` },
    { '@type': 'ListItem', position: 2, name: 'Potencial de Tu Hijo', item: `${BASE_URL}/es/potencial-de-tu-hijo` },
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
  { href: '/es/blog/test-academico-gratuito-fortalezas-debilidades-hijo', tag: 'Evaluación', title: 'Test Académico Gratuito: Descubre el Verdadero Estatus Cognitivo de tu Hijo' },
  { href: '/es/blog/descubrir-fortalezas-ocultas-hijo-guia-moderna-padres', tag: 'Guía', title: 'Descubre las Fortalezas Ocultas de tu Hijo: Guía Moderna para Padres' },
  { href: '/es/blog/actividades-verano-ninos-academicamente-ambiciosos', tag: 'Guía', title: 'Actividades de Verano para Niños Académicamente Ambiciosos' },
]

export default function PotencialDeTuHijoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      <div className="bg-[#0a0a0a] text-white text-center py-2 text-xs font-medium tracking-wide">
        <span className="opacity-60">Desarrollado por</span>{' '}
        <span className="font-semibold">Magenta Networks Pte Ltd</span>
        <span className="opacity-60"> (Singapur)</span>
      </div>

      <section className="bg-gradient-to-b from-[#f5f3ff] to-white pt-20 pb-16 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-xs font-semibold text-indigo-700 uppercase tracking-wider">Evaluación Cognitiva Gratuita</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Descubre el Verdadero<br />
            <span className="text-indigo-600">Estatus Cognitivo de tu Hijo</span>
          </h1>

          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            60 preguntas en cuatro áreas, con una dificultad que se ajusta a las respuestas de tu hijo. Recibes un informe gratuito con sus puntos fuertes y lo que conviene practicar. Las puntuaciones son estimaciones.
          </p>

          <Link
            href={REGISTER_URL}
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base px-8 py-4 rounded-xl transition-colors shadow-lg shadow-indigo-200"
          >
            Evaluar Potencial Cognitivo (Gratis)
          </Link>

          <p className="mt-4 text-xs text-gray-500">
            Gratis &nbsp;•&nbsp; Empieza sin cuenta &nbsp;•&nbsp; Unos 30–45 minutos
          </p>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-white py-5 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: '📊', label: 'Preguntas adaptativas', sub: 'Teoría de Respuesta al Ítem (TRI)' },
            { icon: '🇸🇬', label: 'Magenta Networks', sub: 'Entidad Registrada en Singapur' },
            { icon: '🤖', label: 'Claude AI (Anthropic)', sub: 'Motor de Test Adaptativo' },
            { icon: '🔒', label: 'Cumple con GDPR', sub: 'Privacidad de Datos del Alumno' },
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
          <h2 className="text-2xl font-bold text-gray-900 mb-4">¿Cuál es el Estatus Cognitivo de mi Hijo?</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>El test cubre cuatro áreas:</strong> lengua, matemáticas, razonamiento verbal y razonamiento no verbal. Para cada una da una puntuación estimada, en una escala con media 100, y un percentil. No es una clasificación entre alumnos reales.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Las notas muestran sobre todo lo que se ha enseñado en clase. Este test también mira el razonamiento, por lo que puede dar una imagen distinta. Lo mejor es tener en cuenta las dos cosas.
          </p>
          <Link
            href={REGISTER_URL}
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
          >
            Iniciar evaluación gratuita →
          </Link>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#f9f8ff]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">¿Qué Evaluamos?</h2>
            <p className="text-gray-500 text-base">Cuatro áreas, cada una con su propia puntuación y percentil estimados.</p>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-3">La Base Científica de Eduentry</h2>
            <p className="text-gray-500 text-base">¿Por qué es diferente de los tests y cuestionarios ordinarios?</p>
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
            Pruebas como CAT4 y NWEA MAP se estandarizan con grandes grupos de alumnos. Eduentry es una evaluación orientativa gratuita: no las sustituye y sus puntuaciones no son intercambiables con las de ellas.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#f9f8ff]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Informe de Muestra: Perfil en Cuatro Áreas</h2>
          <p className="text-gray-500 text-base mb-10">Al completar el test, los padres reciben un informe detallado con puntuaciones y percentiles estimados en cuatro áreas.</p>

          <Link href="/es/informe-de-ejemplo" className="block group">
            <div className="border-2 border-indigo-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:border-indigo-300 transition-all bg-gradient-to-br from-indigo-50 to-white">
              <div className="bg-indigo-600 px-6 py-4 text-left">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-bold text-sm">Perfil en Cuatro Áreas</p>
                    <p className="text-indigo-200 text-xs mt-0.5">Eduentry · Informe de Evaluación Cognitiva</p>
                  </div>
                  <div className="bg-white/20 rounded-lg px-3 py-1">
                    <p className="text-white text-xs font-semibold">PDF</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[
                    { label: 'Lectura y Alfabetización', score: '105', pct: 'Percentil 63' },
                    { label: 'Matemáticas y Numérico', score: '112', pct: 'Percentil 79' },
                    { label: 'Razonamiento Verbal', score: '118', pct: 'Percentil 88' },
                    { label: 'Razonamiento Espacial', score: '124', pct: 'Percentil 95' },
                  ].map((item) => (
                    <div key={item.label} className="bg-white border border-gray-100 rounded-xl p-4 text-left shadow-sm">
                      <p className="text-[11px] text-gray-500 mb-1">{item.label}</p>
                      <p className="text-2xl font-extrabold text-indigo-600">{item.score}</p>
                      <p className="text-[11px] font-semibold text-green-600 mt-0.5">{item.pct}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-indigo-50 rounded-xl p-4 text-left">
                  <p className="text-xs font-bold text-indigo-900 mb-1">🏆 Dominio más Fuerte: Razonamiento Espacial</p>
                  <p className="text-xs text-indigo-700 leading-relaxed">El niño del ejemplo está bastante por encima de la media de la escala en reconocimiento de patrones y razonamiento espacial.</p>
                </div>
                <p className="text-indigo-600 text-sm font-semibold mt-4 group-hover:underline">Ver informe de muestra completo →</p>
              </div>
            </div>
          </Link>

          <div className="mt-10">
            <Link
              href={REGISTER_URL}
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base px-8 py-4 rounded-xl transition-colors shadow-lg shadow-indigo-200"
            >
              Evaluar Potencial Cognitivo (Gratis)
            </Link>
            <p className="mt-3 text-xs text-gray-500">Gratis &nbsp;•&nbsp; Empieza sin cuenta &nbsp;•&nbsp; Unos 30–45 minutos</p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Preguntas Frecuentes</h2>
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
          <h2 className="text-xl font-bold text-gray-900 mb-6">Guías Relacionadas</h2>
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
        <p className="text-xs text-white/50 mb-1">Magenta Networks Pte Ltd (Singapur)</p>
        <Link href={REGISTER_URL} className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold transition-colors">
          Iniciar evaluación gratuita →
        </Link>
      </div>
    </>
  )
}
