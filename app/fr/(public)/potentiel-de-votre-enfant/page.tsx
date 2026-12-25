import type { Metadata } from 'next'
import { POTENTIAL_LANGUAGES } from '@/lib/page-alternates'
import Link from 'next/link'

const BASE_URL = 'https://eduentry.com'
const REGISTER_URL = '/fr/evaluation-academique'

export const metadata: Metadata = {
  title: { absolute: 'Niveau cognitif de votre enfant : test gratuit | Eduentry' },
  description:
    'Voyez où en est votre enfant en français, en maths et en raisonnement grâce à un test adaptatif gratuit. 60 questions, 30 à 45 minutes, scores estimés.',
  keywords: [
    'quel est le statut cognitif de mon enfant',
    'positionnement académique de mon enfant parmi ses pairs',
    'test statut cognitif enfant',
    'évaluation cognitive enfant',
    'test enfant gratuit',
    'test potentiel enfant',
    'test aptitude cognitive gratuit',
    'évaluation académique enfant',
    'test raisonnement verbal enfant',
    'test adaptatif enfant',
    'test QI enfant gratuit',
    'comparaison norme internationale',
    'analyse bulletin scolaire enfant',
  ],
  alternates: {
    canonical: `${BASE_URL}/fr/potentiel-de-votre-enfant`,
    languages: POTENTIAL_LANGUAGES,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website',
    url: `${BASE_URL}/fr/potentiel-de-votre-enfant`,
    siteName: 'Eduentry',
    title: 'Quel est le Statut Cognitif de Mon Enfant? — Évaluation Académique Gratuite',
    description: 'Voyez où en est votre enfant en français, en maths et en raisonnement grâce à un test adaptatif gratuit. 60 questions, 30 à 45 minutes, scores estimés.',
    locale: 'fr_FR',
    images: [{ url: `${BASE_URL}/fr/opengraph-image`, width: 1200, height: 630, alt: "Évaluation Cognitive de Votre Enfant — Eduentry" }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Quel est le Statut Cognitif de Mon Enfant? — Évaluation Académique Gratuite',
    description: 'Voyez où en est votre enfant en français, en maths et en raisonnement grâce à un test adaptatif gratuit. 60 questions, 30 à 45 minutes, scores estimés.',
    images: [`${BASE_URL}/fr/opengraph-image`],
  },
}

const DOMAINS = [
  {
    icon: '📖',
    title: 'Lecture & Littératie',
    desc: 'Compréhension de lecture, grammaire et vocabulaire. Capacité à analyser des textes et à en tirer des conclusions.',
  },
  {
    icon: '📐',
    title: 'Mathématiques & Raisonnement Numérique',
    desc: 'Arithmétique, algèbre, géométrie et interprétation de données. Raisonnement numérique indépendant du programme scolaire.',
  },
  {
    icon: '🧠',
    title: 'Raisonnement Verbal',
    desc: 'Analogies, classifications et logique verbale. Capacité à penser et établir des relations à travers le langage.',
  },
  {
    icon: '🔷',
    title: 'Raisonnement Spatial Non-Verbal',
    desc: 'Reconnaissance de motifs, raisonnement spatial et matrices abstraites. Domaine cognitif le plus critique pour les STEM.',
  },
]

const SCIENCE_POINTS = [
  {
    title: 'Test Adaptatif par Ordinateur (CAT)',
    desc: 'La difficulté de chaque question dépend des réponses précédentes. Une bonne réponse amène une question plus difficile, une erreur une question plus facile. Il y a 15 questions par matière.',
  },
  {
    title: 'Modèle IRT à 2 Paramètres Logistiques (2PL)',
    desc: 'Le score est calculé avec la Théorie de Réponse à l’Item (2PL), à partir des réponses et de la difficulté des questions. Il en dit plus qu’un simple nombre de bonnes réponses, mais cela reste une estimation, pas une mesure exacte.',
  },
  {
    title: 'Échelle Mondiale Standard',
    desc: 'Une échelle de moyenne 100 et d’écart-type 15. Les scores sont des estimations : ils ne reposent pas sur un échantillon national ou international d’enfants et ne sont pas interchangeables avec des résultats officiels.',
  },
]

const FAQS = [
  {
    q: "Que montre l'évaluation du statut cognitif de mon enfant?",
    a: 'L’évaluation porte sur quatre domaines : français, mathématiques, raisonnement verbal et raisonnement non verbal. Chacun donne un score estimé, sur une échelle de moyenne 100, et un percentile. Le percentile est calculé à partir d’une courbe normale standard ; ce n’est pas un classement entre élèves réels.',
  },
  {
    q: 'Les notes scolaires révèlent-elles le vrai potentiel de mon enfant?',
    a: 'Pas toujours. Les notes montrent surtout ce qui a été enseigné en classe. Des compétences comme le raisonnement ou la reconnaissance de motifs y apparaissent moins. Les notes et ce test peuvent donc donner des résultats différents, et il est utile de regarder les deux.',
  },
  {
    q: "L'évaluation est-elle gratuite?",
    a: 'Oui, entièrement gratuite. Il n’y a ni frais ni abonnement, et vous pouvez commencer sans créer de compte. Un compte gratuit est nécessaire pour voir le rapport complet.',
  },
  {
    q: 'Combien de temps dure le test?',
    a: 'Environ 10 minutes par matière, soit 30 à 45 minutes au total. Le test est enregistré : votre enfant peut reprendre là où il s’est arrêté.',
  },
  {
    q: 'À quelle tranche d\'âge convient-il?',
    a: 'Aux enfants âgés de 6 à 17 ans. Le système se calibre automatiquement pour chaque groupe d\'âge; les questions s\'adaptent au niveau de l\'enfant.',
  },
  {
    q: 'Que m\'apprend le rapport?',
    a: 'Le rapport contient des scores et percentiles estimés dans quatre domaines, le domaine le plus fort, celui à travailler en priorité et des suggestions générées par IA. Il ne doit pas être le seul critère pour des décisions comme le choix d’une école.',
  },
  {
    q: 'En quoi est-ce différent des tests scolaires?',
    a: 'Les contrôles scolaires mesurent les connaissances d’un programme précis. Ce test porte sur le français et les maths, mais aussi sur le raisonnement verbal et non verbal. Les questions deviennent plus faciles ou plus difficiles selon les réponses.',
  },
  {
    q: 'Mon enfant a une intelligence spatiale élevée mais de mauvaises notes. Est-ce normal?',
    a: 'Oui, cela peut arriver. Le raisonnement spatial se voit peu dans les notes scolaires. Si l’écart est important ou vous inquiète, parlez-en à son enseignant.',
  },
  {
    q: 'Puis-je partager les résultats avec l\'école?',
    a: 'Oui. Vous pouvez partager le rapport avec l’enseignant : c’est un bon point de départ pour parler des points forts et des points faibles. Précisez qu’il s’agit d’une évaluation indicative faite à la maison, et non d’un résultat officiel.',
  },
  {
    q: "Cela identifie-t-il la surdouance ou les talents spéciaux?",
    a: 'Non. Ce test ne peut pas diagnostiquer la douance, ni des troubles comme la dyslexie, la dyscalculie ou le TDAH. Un score élevé peut être une bonne raison d’en parler à l’école. Un résultat formel demande l’évaluation d’un professionnel.',
  },
]

const PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${BASE_URL}/fr/potentiel-de-votre-enfant#webpage`,
  url: `${BASE_URL}/fr/potentiel-de-votre-enfant`,
  name: 'Quel est le Statut Cognitif de Mon Enfant? — Évaluation Académique Gratuite',
  description: 'Voyez où en est votre enfant en français, en maths et en raisonnement grâce à un test adaptatif gratuit. 60 questions, 30 à 45 minutes, scores estimés.',
  inLanguage: 'fr',
  isPartOf: { '@type': 'WebSite', '@id': `${BASE_URL}/#website` },
}

const SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${BASE_URL}/fr/potentiel-de-votre-enfant#service`,
  name: 'Évaluation Cognitive Enfant',
  description: 'Évaluation adaptative gratuite pour les enfants de 6 à 17 ans : français, mathématiques, raisonnement verbal et non verbal.',
  provider: { '@type': 'Organization', name: 'Eduentry', url: BASE_URL },
  url: `${BASE_URL}/fr/potentiel-de-votre-enfant`,
  inLanguage: 'fr',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${BASE_URL}/fr` },
    { '@type': 'ListItem', position: 2, name: 'Potentiel de Votre Enfant', item: `${BASE_URL}/fr/potentiel-de-votre-enfant` },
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
  { href: '/fr/blog/test-academique-gratuit-forces-faiblesses-enfant', tag: 'Évaluation', title: "Test Académique Gratuit: Découvrez le Vrai Statut Cognitif de Votre Enfant" },
  { href: '/fr/blog/decouvrir-forces-cachees-enfant-guide-parents-moderne', tag: 'Guide', title: 'Découvrir les Forces Cachées de Votre Enfant: Guide Moderne pour Parents' },
  { href: '/fr/blog/enfant-intelligent-mauvaises-notes', tag: 'Guide', title: 'Enfant Intelligent, Mauvaises Notes: Guide pour Parents' },
]

export default function PotentielDeVotreEnfantPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />

      <div className="bg-[#0a0a0a] text-white text-center py-2 text-xs font-medium tracking-wide">
        <span className="opacity-60">Propulsé par</span>{' '}
        <span className="font-semibold">Magenta Networks Pte Ltd</span>
        <span className="opacity-60"> (Singapour)</span>
      </div>

      <section className="bg-gradient-to-b from-[#f5f3ff] to-white pt-20 pb-16 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-xs font-semibold text-indigo-700 uppercase tracking-wider">Évaluation Cognitive Gratuite</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Découvrez le Vrai Statut<br />
            <span className="text-indigo-600">Cognitif de Votre Enfant</span>
          </h1>

          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            60 questions dans quatre domaines, dont la difficulté s’ajuste aux réponses de votre enfant. Vous recevez un rapport gratuit sur ses points forts et ce qu’il doit travailler. Les scores sont des estimations.
          </p>

          <Link
            href={REGISTER_URL}
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base px-8 py-4 rounded-xl transition-colors shadow-lg shadow-indigo-200"
          >
            Évaluer le Potentiel Cognitif (Gratuit)
          </Link>

          <p className="mt-4 text-xs text-gray-500">
            Gratuit &nbsp;•&nbsp; Commencez sans compte &nbsp;•&nbsp; 30 à 45 minutes environ
          </p>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-white py-5 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: '📊', label: 'Questions adaptatives', sub: 'Théorie de Réponse à l’Item (TRI)' },
            { icon: '🇸🇬', label: 'Magenta Networks', sub: 'Entité Enregistrée à Singapour' },
            { icon: '🤖', label: 'Claude AI (Anthropic)', sub: 'Moteur de Test Adaptatif' },
            { icon: '🔒', label: 'Conforme RGPD', sub: 'Confidentialité des Données Élèves' },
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
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Quel est le statut cognitif de mon enfant?</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Le test porte sur quatre domaines :</strong> français, mathématiques, raisonnement verbal et raisonnement non verbal. Chacun donne un score estimé, sur une échelle de moyenne 100, et un percentile. Ce n’est pas un classement entre élèves réels.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Les notes montrent surtout ce qui a été enseigné en classe. Ce test regarde aussi le raisonnement et peut donc donner une image différente. Le mieux est de tenir compte des deux.
          </p>
          <Link
            href={REGISTER_URL}
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
          >
            Démarrer l&apos;évaluation gratuite →
          </Link>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#f9f8ff]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Que mesurons-nous?</h2>
            <p className="text-gray-500 text-base">Quatre domaines, chacun avec son score et son percentile estimés.</p>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-3">La Base Scientifique d&apos;Eduentry</h2>
            <p className="text-gray-500 text-base">Pourquoi est-ce différent des tests et questionnaires ordinaires?</p>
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
            Des tests comme le CAT4 et le NWEA MAP sont étalonnés sur de grands groupes d’élèves. Eduentry est une évaluation indicative gratuite : elle ne les remplace pas et ses scores ne sont pas interchangeables avec les leurs.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#f9f8ff]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Exemple de Rapport : Profil en Quatre Domaines</h2>
          <p className="text-gray-500 text-base mb-10">Lorsque le test est terminé, les parents reçoivent un rapport détaillé avec des scores et percentiles estimés dans quatre domaines.</p>

          <Link href="/fr/exemple-de-rapport" className="block group">
            <div className="border-2 border-indigo-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:border-indigo-300 transition-all bg-gradient-to-br from-indigo-50 to-white">
              <div className="bg-indigo-600 px-6 py-4 text-left">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-bold text-sm">Profil en Quatre Domaines</p>
                    <p className="text-indigo-200 text-xs mt-0.5">Eduentry · Rapport d&apos;Évaluation Cognitive</p>
                  </div>
                  <div className="bg-white/20 rounded-lg px-3 py-1">
                    <p className="text-white text-xs font-semibold">PDF</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[
                    { label: 'Français & Littératie', score: '105', pct: '63e Percentile' },
                    { label: 'Mathématiques & Numérique', score: '112', pct: '79e Percentile' },
                    { label: 'Raisonnement Verbal', score: '118', pct: '88e Percentile' },
                    { label: 'Raisonnement Spatial', score: '124', pct: '95e Percentile' },
                  ].map((item) => (
                    <div key={item.label} className="bg-white border border-gray-100 rounded-xl p-4 text-left shadow-sm">
                      <p className="text-[11px] text-gray-500 mb-1">{item.label}</p>
                      <p className="text-2xl font-extrabold text-indigo-600">{item.score}</p>
                      <p className="text-[11px] font-semibold text-green-600 mt-0.5">{item.pct}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-indigo-50 rounded-xl p-4 text-left">
                  <p className="text-xs font-bold text-indigo-900 mb-1">🏆 Domaine le Plus Fort: Raisonnement Spatial</p>
                  <p className="text-xs text-indigo-700 leading-relaxed">L’enfant de l’exemple est nettement au-dessus de la moyenne de l’échelle en reconnaissance de motifs et en raisonnement spatial.</p>
                </div>
                <p className="text-indigo-600 text-sm font-semibold mt-4 group-hover:underline">Voir l&apos;exemple de rapport complet →</p>
              </div>
            </div>
          </Link>

          <div className="mt-10">
            <Link
              href={REGISTER_URL}
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base px-8 py-4 rounded-xl transition-colors shadow-lg shadow-indigo-200"
            >
              Évaluer le Potentiel Cognitif (Gratuit)
            </Link>
            <p className="mt-3 text-xs text-gray-500">Gratuit &nbsp;•&nbsp; Commencez sans compte &nbsp;•&nbsp; 30 à 45 minutes environ</p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Questions Fréquentes</h2>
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
          <h2 className="text-xl font-bold text-gray-900 mb-6">Guides Associés</h2>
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
        <p className="text-xs text-white/50 mb-1">Magenta Networks Pte Ltd (Singapour)</p>
        <Link href={REGISTER_URL} className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold transition-colors">
          Démarrer l&apos;évaluation gratuite →
        </Link>
      </div>
    </>
  )
}
