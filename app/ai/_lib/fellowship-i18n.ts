// Text of the fellowship page in es, fr, ar, ru and zh.
// English and Turkish have their own page files; keep prices, dates and rules the same in all seven.

export type FellowshipLocale = 'es' | 'fr' | 'ar' | 'ru' | 'zh'

const BASE_URL = 'https://eduentry.ai'

export const FELLOWSHIP_LANGUAGES = {
  'en-GB': `${BASE_URL}/work-experience`,
  tr: `${BASE_URL}/tr/work-experience`,
  es: `${BASE_URL}/es/work-experience`,
  fr: `${BASE_URL}/fr/work-experience`,
  ar: `${BASE_URL}/ar/work-experience`,
  ru: `${BASE_URL}/ru/work-experience`,
  zh: `${BASE_URL}/zh/work-experience`,
  'x-default': `${BASE_URL}/work-experience`,
}

interface Card { title: string; who: string; hours: string; length: string; price: string }
interface Share { title: string; body: string; items: string[] }
interface Step { label: string; title: string; body: string; note: string; badge: string }

export interface FellowshipText {
  ogLocale: string
  meta: { title: string; description: string }
  hero: {
    badge: [string, string]
    h1: [string, string]
    /** The middle part is shown in bold. */
    intro: [string, string, string]
    owner: string
    cta: string
    ctaSecondary: string
    english: string
    /** The middle part is the link to the school student test. */
    school: [string, string, string]
    trust: { runBy: string; engine: string; tools: string; gdpr: string }
  }
  tracks: { eyebrow: string; heading: string; intro: string; more: string; list: { title: string; desc: string; href: string }[] }
  programme: {
    eyebrow: string
    heading: string
    intro: string
    labels: { who: string; hours: string; length: string; price: string }
    school: Card
    summer: Card
    rules: string
    remote: Share
    mentoring: Share
  }
  selection: { eyebrow: string; heading: string; intro: string; steps: [Step, Step]; cta: string }
  faq: { eyebrow: string; heading: string; list: { q: string; a: string }[] }
  reading: { eyebrow: string; heading: string; intro: string; more: string; list: { title: string; desc: string; slug: string; tag: string }[] }
  schema: { name: string; description: string; serviceType: string; schoolOffer: string; summerOffer: string }
}

export const FELLOWSHIP_I18N: Record<FellowshipLocale, FellowshipText> = {
  // ── Spanish ─────────────────────────────────────────────────────────────
  es: {
    ogLocale: 'es_ES',
    meta: {
      title: 'Programa profesional global, de 14 a 22 años (de pago) — Eduentry.ai',
      description: 'Programa híbrido de pago de Magenta Networks para jóvenes de 14 a 22 años. 1.500 USD al mes durante el curso, o 4.500 USD por 3 meses. Empieza con un test gratuito.',
    },
    hero: {
      badge: ['PRIMER GRUPO: EMPIEZA EL 10 DE ENERO DE 2027', 'HASTA 5 PLAZAS'],
      h1: ['Conecta tus estudios', 'con proyectos tecnológicos reales'],
      intro: [
        'Haz el test de preparación para prácticas con IA, de 20 minutos. El 10 % con mejor puntuación pasa a una tarea práctica para optar a una plaza en nuestro ',
        'programa híbrido de pago',
        ' para jóvenes de 14 a 22 años. El test es gratuito. El programa cuesta 1.500 USD al mes durante el curso escolar, o 4.500 USD por 3 meses.',
      ],
      owner: 'Magenta Networks es propietaria de Eduentry. Los proyectos son para empresas que ella misma dirige, no para empleadores externos.',
      cta: 'Hacer el test gratuito (20 min)',
      ctaSecondary: 'Ver cómo funciona el programa',
      english: 'El formulario, el test y el informe están en inglés.',
      school: ['¿Estás en el instituto? Haz mejor ', 'el test para estudiantes de secundaria', '. Las solicitudes se cierran el 3 de enero de 2027.'],
      trust: { runBy: 'Organizado por', engine: 'Test adaptativo con Claude AI', tools: 'Trabajo con Jira y Slack', gdpr: 'Conforme al RGPD' },
    },
    tracks: {
      eyebrow: 'ÁREAS DE EVALUACIÓN',
      heading: 'Elige tu área profesional',
      intro: 'El test se ajusta al área que elijas. Las preguntas miden cómo aplicas lo que sabes, no lo que has memorizado.',
      more: 'Más información →',
      list: [
        { title: 'IA e ingeniería de software', desc: 'Análisis de código, trabajo asíncrono con git, lógica de diseño de sistemas y resolución de problemas de integración de API.', href: '/es/tecnologia' },
        { title: 'Análisis e ingeniería de datos', desc: 'Python, SQL, flujos de datos, interpretación de gráficos y toma de decisiones con estadística.', href: '/es/analisis-de-datos' },
        { title: 'Crecimiento y marketing digital', desc: 'SEO, creación de contenido con IA, análisis de campañas, optimización del embudo e informes de rendimiento.', href: '/es/marketing-digital' },
        { title: 'Desarrollo de negocio e investigación tecnológica', desc: 'Estudios de mercado, comunicación empresarial, análisis de la competencia y redacción de especificaciones técnicas.', href: '/es/empresa' },
      ],
    },
    programme: {
      eyebrow: 'EL PROGRAMA',
      heading: 'Programa híbrido, de 14 a 22 años',
      intro: 'Proyectos reales y mentoría semanal. Es un programa de pago.',
      labels: { who: 'Para quién', hours: 'Horas', length: 'Duración', price: 'Precio' },
      school: { title: 'Curso escolar', who: 'Estudiantes de instituto', hours: '2–3 por semana', length: 'Mes a mes', price: '1.500 USD al mes' },
      summer: { title: 'Verano y universidad', who: 'Universitarios y, en verano, cualquier estudiante', hours: '10–15 por semana', length: '3 meses', price: '4.500 USD en total' },
      rules: 'Hasta 5 estudiantes al mes. Las solicitudes se cierran 7 días antes del inicio de cada grupo. Reembolso completo si cancelas antes de tu fecha de inicio; después no hay reembolsos. ¿Tienes menos de 18 años? Tu padre, madre o tutor debe dar antes su consentimiento.',
      remote: {
        title: 'Trabajo en remoto',
        body: 'Trabaja en proyectos reales de empresas dirigidas por Magenta Networks. Todo se gestiona con Jira, Slack y GitHub, herramientas que usan equipos tecnológicos de todo el mundo.',
        items: ['Proyectos reales de empresa', 'Gestión de tareas en Jira', 'Control de versiones en GitHub', 'Comunicación asíncrona en Slack'],
      },
      mentoring: {
        title: 'Mentoría y reuniones',
        body: 'Revisiones semanales de código y estrategia con mentores de Magenta Networks. El programa termina con una presentación final en la que los participantes muestran su trabajo al equipo de Magenta Networks.',
        items: ['Revisión semanal con un mentor', 'Mentores de Magenta Networks', 'Presentación final del proyecto', 'Certificado verificado del programa'],
      },
    },
    selection: {
      eyebrow: 'PROCESO DE SELECCIÓN',
      heading: 'Evaluación en 2 pasos',
      intro: 'Exigente, rápida y justa. En total, menos de 5 horas de tu tiempo.',
      steps: [
        { label: 'PASO UNO', title: 'Test adaptativo con IA de 20 minutos', body: 'Las preguntas se adaptan a tus respuestas. Cuatro fases: aptitud general, conocimientos del área, habilidades interpersonales (juicio situacional) y perfil de intereses.', note: 'Gratis · Necesitas una cuenta para que podamos guardar tus respuestas', badge: 'Informe de preparación con IA en tu cuenta' },
        { label: 'PASO DOS', title: 'Tarea práctica con 48 horas de plazo', body: 'Una tarea real en Jira o GitHub de tu área, solo para los candidatos preseleccionados. Requiere entre 2 y 4 horas. La evalúan ingenieros y estrategas de Magenta Networks.', note: 'Tu resultado decide si se te ofrece una plaza', badge: 'Solo por invitación: el 10 % con mejor puntuación' },
      ],
      cta: 'Empezar el test gratuito →',
    },
    faq: {
      eyebrow: 'PREGUNTAS',
      heading: 'Preguntas frecuentes',
      list: [
        { q: '¿Quién puede presentarse?', a: 'Estudiantes de 14 a 22 años de cualquier país. Los universitarios usan el formulario del programa. Los estudiantes de instituto hacen en su lugar nuestro test de preparación para prácticas. No se exige una nota media mínima. El 10 % con mejor puntuación recibe una invitación a una tarea práctica con 48 horas de plazo, y esa tarea decide a quién se ofrece una plaza. Si tienes menos de 18 años, tu padre, madre o tutor debe dar su consentimiento antes de que empieces.' },
        { q: '¿Cuánto tiempo requiere el programa?', a: 'Estudiantes de instituto durante el curso: 2–3 horas por semana. Universitarios y todos los participantes del programa de verano: 10–15 horas por semana durante 3 meses. El 80 % es trabajo en remoto en proyectos reales de empresas dirigidas por Magenta Networks (Jira, Slack, GitHub). El 20 % son reuniones semanales con mentores de Magenta Networks y la presentación final.' },
        { q: '¿Cuesta algo presentarse o participar?', a: 'El test con IA es gratuito. El programa es de pago. Los estudiantes de instituto pagan 1.500 USD al mes durante el curso, mes a mes. Los universitarios y todos los participantes del programa de verano pagan 4.500 USD en total por 3 meses. No es un empleo remunerado, y solo decides si participas después de que te ofrezcan una plaza.' },
        { q: '¿Me devuelven el dinero si cancelo?', a: 'Sí, si cancelas antes de tu fecha de inicio: te devolvemos el importe completo. Después de la fecha de inicio no hacemos reembolsos. Esto no afecta a tus derechos legales como consumidor.' },
        { q: '¿Qué recibo al terminar el programa?', a: 'Un certificado verificado del programa de Eduentry.ai, un informe detallado de habilidades y una referencia de Magenta Networks.' },
        { q: '¿En qué consiste la tarea de 48 horas?', a: 'Los candidatos preseleccionados (el 10 % con mejor puntuación en el test) reciben una tarea real en Jira o GitHub del área que han elegido. Es un ejercicio práctico con tiempo limitado, no un examen. Se tarda entre 2 y 4 horas en completarla.' },
        { q: '¿Cuándo empieza el próximo grupo y cuál es la fecha límite?', a: 'El primer grupo empieza el 10 de enero de 2027. Las solicitudes se cierran 7 días antes del inicio de cada grupo, así que la fecha límite para el primero es el 3 de enero de 2027. Admitimos hasta 5 estudiantes al mes.' },
        { q: '¿En qué idioma están el test y el formulario?', a: 'El formulario de solicitud, el test y el informe están en inglés.' },
      ],
    },
    reading: {
      eyebrow: 'PARA SABER MÁS',
      heading: 'Lecturas sobre la experiencia laboral',
      intro: 'Investigación y guías generales sobre la experiencia laboral. Estos estudios no analizaron este programa.',
      more: 'Leer en Eduentry.com →',
      list: [
        { title: 'Investigación de la OCDE: experiencia laboral en la adolescencia y carrera profesional', desc: 'Qué encontró la OCDE sobre la experiencia laboral temprana y los resultados en la vida adulta.', slug: 'oecd-experiencia-laboral-adolescentes-resultados-carrera', tag: 'Investigación' },
        { title: 'PISA 2025: resultados y experiencia laboral', desc: 'Qué encontró PISA 2025 en lectura y matemáticas, y qué significa para los estudiantes.', slug: 'pisa-2025-experiencia-laboral-preparacion-estudiantes', tag: 'Datos' },
        { title: 'Cómo conseguir prácticas tecnológicas antes de la universidad', desc: 'Guía paso a paso para estudiantes que buscan experiencia en tecnología antes del primer año.', slug: 'practicas-tecnologia-antes-universidad', tag: 'Guía' },
        { title: 'Cómo encontrar prácticas siendo estudiante', desc: 'Guía práctica sobre solicitudes y contacto directo con empresas.', slug: 'como-encontrar-practicas-siendo-estudiante', tag: 'Guía' },
      ],
    },
    schema: {
      name: 'Programa profesional global de Magenta Networks',
      description: 'Programa híbrido de pago para estudiantes de 14 a 22 años, con proyectos reales en empresas dirigidas por Magenta Networks, mentoría semanal y certificado. Primero un test gratuito y después una tarea práctica para el 10 % con mejor puntuación.',
      serviceType: 'Programa de experiencia laboral',
      schoolOffer: 'Curso escolar, mes a mes',
      summerOffer: 'Verano y universidad, 3 meses',
    },
  },

  // ── French ──────────────────────────────────────────────────────────────
  fr: {
    ogLocale: 'fr_FR',
    meta: {
      title: 'Programme professionnel mondial, 14–22 ans (payant) — Eduentry.ai',
      description: 'Programme hybride payant de Magenta Networks pour les 14–22 ans. 1 500 USD par mois pendant l’année scolaire, ou 4 500 USD pour 3 mois. Commencez par un test gratuit.',
    },
    hero: {
      badge: ['PREMIER GROUPE : DÉBUT LE 10 JANVIER 2027', '5 PLACES MAXIMUM'],
      h1: ['Reliez vos études', 'à de vrais projets technologiques'],
      intro: [
        'Passez le test de préparation au stage par IA, en 20 minutes. Les 10 % ayant obtenu les meilleurs scores passent à une épreuve pratique pour obtenir une place dans notre ',
        'programme hybride payant',
        ' pour les 14–22 ans. Le test est gratuit. Le programme coûte 1 500 USD par mois pendant l’année scolaire, ou 4 500 USD pour 3 mois.',
      ],
      owner: 'Magenta Networks est propriétaire d’Eduentry. Les projets sont destinés aux entreprises qu’elle dirige, et non à des employeurs extérieurs.',
      cta: 'Passer le test gratuit (20 min)',
      ctaSecondary: 'Voir le déroulement du programme',
      english: 'Le formulaire, le test et le rapport sont en anglais.',
      school: ['Vous êtes au collège ou au lycée ? Passez plutôt ', 'le test destiné aux élèves', '. Clôture des candidatures : 3 janvier 2027.'],
      trust: { runBy: 'Organisé par', engine: 'Test adaptatif avec Claude AI', tools: 'Travail avec Jira et Slack', gdpr: 'Conforme au RGPD' },
    },
    tracks: {
      eyebrow: 'DOMAINES D’ÉVALUATION',
      heading: 'Choisissez votre domaine',
      intro: 'Le test s’adapte au domaine choisi. Les questions mesurent votre capacité à appliquer vos connaissances, pas votre mémoire.',
      more: 'En savoir plus →',
      list: [
        { title: 'IA et génie logiciel', desc: 'Analyse de code, travail asynchrone avec git, logique de conception de systèmes et résolution de problèmes d’intégration d’API.', href: '/fr/technologie' },
        { title: 'Analyse et ingénierie des données', desc: 'Python, SQL, pipelines de données, lecture de graphiques et prise de décision fondée sur les statistiques.', href: '/fr/analyse-de-donnees' },
        { title: 'Croissance et marketing digital', desc: 'SEO, création de contenu avec l’IA, analyse de campagnes, optimisation du tunnel de conversion et rapports de performance.', href: '/fr/marketing-digital' },
        { title: 'Développement commercial et veille technologique', desc: 'Études de marché, communication professionnelle, analyse de la concurrence et rédaction de spécifications techniques.', href: '/fr/entreprise' },
      ],
    },
    programme: {
      eyebrow: 'LE PROGRAMME',
      heading: 'Programme hybride, 14–22 ans',
      intro: 'De vrais projets et un mentorat hebdomadaire. Ce programme est payant.',
      labels: { who: 'Pour qui', hours: 'Heures', length: 'Durée', price: 'Prix' },
      school: { title: 'Année scolaire', who: 'Collégiens et lycéens', hours: '2–3 par semaine', length: 'Mois par mois', price: '1 500 USD par mois' },
      summer: { title: 'Été et université', who: 'Étudiants à l’université, et tous les élèves en été', hours: '10–15 par semaine', length: '3 mois', price: '4 500 USD au total' },
      rules: '5 participants maximum par mois. Les candidatures sont closes 7 jours avant le début de chaque groupe. Remboursement intégral si vous annulez avant votre date de début ; aucun remboursement ensuite. Vous avez moins de 18 ans ? Un parent ou tuteur doit d’abord donner son accord.',
      remote: {
        title: 'Travail à distance',
        body: 'Travaillez sur de vrais projets d’entreprises dirigées par Magenta Networks. Tout est géré avec Jira, Slack et GitHub, des outils utilisés par des équipes technologiques du monde entier.',
        items: ['Vrais projets d’entreprise', 'Gestion des tâches dans Jira', 'Gestion de versions avec GitHub', 'Échanges asynchrones sur Slack'],
      },
      mentoring: {
        title: 'Mentorat et réunions',
        body: 'Revues hebdomadaires de code et de stratégie avec des mentors de Magenta Networks. Le programme se termine par une présentation finale au cours de laquelle les participants montrent leur travail à l’équipe de Magenta Networks.',
        items: ['Revue hebdomadaire avec un mentor', 'Mentors de Magenta Networks', 'Présentation finale du projet', 'Certificat vérifié du programme'],
      },
    },
    selection: {
      eyebrow: 'PROCESSUS DE SÉLECTION',
      heading: 'Une évaluation en 2 étapes',
      intro: 'Exigeante, rapide et équitable. Moins de 5 heures de votre temps au total.',
      steps: [
        { label: 'ÉTAPE 1', title: 'Test adaptatif par IA de 20 minutes', body: 'Les questions s’adaptent à vos réponses. Quatre phases : aptitude générale, connaissances du domaine, compétences relationnelles (jugement situationnel) et profil d’intérêts.', note: 'Gratuit · Un compte est nécessaire pour enregistrer vos réponses', badge: 'Rapport de préparation par IA dans votre compte' },
        { label: 'ÉTAPE 2', title: 'Épreuve pratique à rendre sous 48 heures', body: 'Une vraie tâche Jira ou GitHub dans votre domaine, réservée aux candidats présélectionnés. Elle demande 2 à 4 heures. Elle est évaluée par des ingénieurs et stratèges de Magenta Networks.', note: 'Votre résultat détermine si une place vous est proposée', badge: 'Sur invitation : les 10 % ayant obtenu les meilleurs scores' },
      ],
      cta: 'Commencer le test gratuit →',
    },
    faq: {
      eyebrow: 'FAQ',
      heading: 'Questions fréquentes',
      list: [
        { q: 'Qui peut postuler ?', a: 'Les élèves et étudiants de 14 à 22 ans, de tous les pays. Les étudiants à l’université utilisent le formulaire du programme. Les collégiens et lycéens passent à la place notre test de préparation au stage. Aucune moyenne minimale n’est exigée. Les 10 % ayant obtenu les meilleurs scores sont invités à une épreuve pratique à rendre sous 48 heures, et c’est elle qui détermine à qui une place est proposée. Si vous avez moins de 18 ans, un parent ou tuteur doit donner son accord avant votre participation.' },
        { q: 'Combien de temps le programme demande-t-il ?', a: 'Collégiens et lycéens pendant l’année scolaire : 2–3 heures par semaine. Étudiants à l’université et tous les participants du programme d’été : 10–15 heures par semaine pendant 3 mois. 80 % du temps est consacré au travail à distance sur de vrais projets d’entreprises dirigées par Magenta Networks (Jira, Slack, GitHub). Les 20 % restants correspondent aux réunions hebdomadaires avec les mentors de Magenta Networks et à la présentation finale.' },
        { q: 'La candidature ou la participation est-elle payante ?', a: 'Le test par IA est gratuit. Le programme est payant. Les collégiens et lycéens paient 1 500 USD par mois pendant l’année scolaire, mois par mois. Les étudiants à l’université et tous les participants du programme d’été paient 4 500 USD au total pour 3 mois. Il ne s’agit pas d’un emploi salarié, et vous ne décidez de participer qu’après avoir reçu une proposition de place.' },
        { q: 'Puis-je être remboursé si j’annule ?', a: 'Oui, si vous annulez avant votre date de début : le remboursement est intégral. Après la date de début, nous n’accordons aucun remboursement. Cela n’affecte pas vos droits légaux en tant que consommateur.' },
        { q: 'Que reçoit-on à la fin du programme ?', a: 'Un certificat vérifié du programme Eduentry.ai, un rapport de compétences détaillé et une lettre de recommandation de Magenta Networks.' },
        { q: 'En quoi consiste l’épreuve de 48 heures ?', a: 'Les candidats présélectionnés (les 10 % ayant obtenu les meilleurs scores au test) reçoivent une vraie tâche Jira ou GitHub correspondant au domaine choisi. C’est un exercice pratique limité dans le temps, pas un examen. Il faut environ 2 à 4 heures pour le terminer.' },
        { q: 'Quand commence le prochain groupe et quelle est la date limite ?', a: 'Le premier groupe commence le 10 janvier 2027. Les candidatures sont closes 7 jours avant le début de chaque groupe : la date limite pour le premier est donc le 3 janvier 2027. Nous acceptons 5 participants maximum par mois.' },
        { q: 'Dans quelle langue sont le test et le formulaire ?', a: 'Le formulaire de candidature, le test et le rapport sont en anglais.' },
      ],
    },
    reading: {
      eyebrow: 'POUR ALLER PLUS LOIN',
      heading: 'À lire sur l’expérience professionnelle',
      intro: 'Études et guides généraux sur l’expérience professionnelle. Ces études ne portaient pas sur ce programme.',
      more: 'Lire sur Eduentry.com →',
      list: [
        { title: 'Recherche de l’OCDE : expérience professionnelle des adolescents et carrière', desc: 'Ce que l’OCDE a constaté sur l’expérience professionnelle précoce et la situation à l’âge adulte.', slug: 'oecd-experience-professionnelle-adolescents-resultats-carriere', tag: 'Recherche' },
        { title: 'PISA 2025 : résultats et expérience professionnelle', desc: 'Ce que PISA 2025 a constaté en lecture et en mathématiques, et ce que cela signifie pour les élèves.', slug: 'pisa-2025-experience-professionnelle-etudiants', tag: 'Données' },
        { title: 'L’expérience professionnelle en entreprise au lycée', desc: 'Ce qu’elle implique, où trouver un stage et comment préparer sa candidature.', slug: 'stage-experience-professionnelle-lycee', tag: 'Guide' },
        { title: 'Comment trouver un stage étudiant', desc: 'Guide pratique sur les candidatures et la prise de contact avec les entreprises.', slug: 'comment-trouver-un-stage-etudiant', tag: 'Guide' },
      ],
    },
    schema: {
      name: 'Programme professionnel mondial de Magenta Networks',
      description: 'Programme hybride payant pour les élèves et étudiants de 14 à 22 ans, avec de vrais projets dans des entreprises dirigées par Magenta Networks, un mentorat hebdomadaire et un certificat. D’abord un test gratuit, puis une épreuve pratique pour les 10 % ayant obtenu les meilleurs scores.',
      serviceType: 'Programme d’expérience professionnelle',
      schoolOffer: 'Année scolaire, mois par mois',
      summerOffer: 'Été et université, 3 mois',
    },
  },

  // ── Arabic ──────────────────────────────────────────────────────────────
  ar: {
    ogLocale: 'ar_AE',
    meta: {
      title: 'البرنامج المهني العالمي من 14 إلى 22 عاماً (برسوم) — Eduentry.ai',
      description: 'برنامج هجين برسوم من Magenta Networks للأعمار من 14 إلى 22 عاماً. 1,500 دولار أمريكي شهرياً خلال العام الدراسي، أو 4,500 دولار أمريكي لمدة 3 أشهر. ابدأ باختبار مجاني مدته 20 دقيقة.',
    },
    hero: {
      badge: ['المجموعة الأولى: تبدأ في 10 يناير 2027', '5 أماكن كحد أقصى'],
      h1: ['اربط دراستك', 'بمشاريع تقنية حقيقية'],
      intro: [
        'أجرِ اختبار الجاهزية للتدريب بالذكاء الاصطناعي خلال 20 دقيقة. ينتقل أصحاب أعلى 10% من الدرجات إلى مهمة عملية للحصول على مكان في ',
        'برنامجنا الهجين برسوم يدفعها الطالب',
        ' للأعمار من 14 إلى 22 عاماً. الاختبار مجاني. تبلغ رسوم البرنامج 1,500 دولار أمريكي شهرياً خلال العام الدراسي، أو 4,500 دولار أمريكي لمدة 3 أشهر.',
      ],
      owner: 'شركة Magenta Networks هي المالكة لـ Eduentry. المشاريع مخصصة لشركات تديرها بنفسها، وليست لجهات عمل خارجية.',
      cta: 'ابدأ الاختبار المجاني (20 دقيقة)',
      ctaSecondary: 'اطّلع على تفاصيل البرنامج',
      english: 'استمارة التقديم والاختبار والتقرير باللغة الإنجليزية.',
      school: ['هل أنت طالب في المدرسة؟ أجرِ بدلاً من ذلك ', 'الاختبار المخصص لطلاب المدارس', '. يُغلق باب التقديم في 3 يناير 2027.'],
      trust: { runBy: 'تنظيم', engine: 'اختبار تكيّفي بتقنية Claude AI', tools: 'العمل باستخدام Jira وSlack', gdpr: 'متوافق مع اللائحة الأوروبية GDPR' },
    },
    tracks: {
      eyebrow: 'مسارات التقييم',
      heading: 'اختر مسارك المهني',
      intro: 'يُضبط الاختبار وفق المسار الذي تختاره. تقيس الأسئلة قدرتك على تطبيق ما تعرفه، لا على الحفظ.',
      more: 'اعرف المزيد ←',
      list: [
        { title: 'الذكاء الاصطناعي وهندسة البرمجيات', desc: 'تحليل الشيفرة البرمجية، والعمل غير المتزامن باستخدام git، ومنطق تصميم الأنظمة، وحل مشكلات ربط واجهات API.', href: '/ar/taqniya' },
        { title: 'تحليل البيانات وهندستها', desc: 'Python وSQL ومسارات معالجة البيانات وقراءة الرسوم البيانية واتخاذ القرارات بناءً على الإحصاء.', href: '/ar/bayanat' },
        { title: 'النمو والتسويق الرقمي', desc: 'تحسين محركات البحث، وإعداد المحتوى بالذكاء الاصطناعي، وتحليل الحملات، وتحسين مسار التحويل، وتقارير الأداء.', href: '/ar/tawiq' },
        { title: 'تطوير الأعمال والبحث التقني', desc: 'أبحاث السوق، والتواصل في بيئة العمل، وتحليل المنافسين، وكتابة المواصفات التقنية.', href: '/ar/aamal' },
      ],
    },
    programme: {
      eyebrow: 'البرنامج',
      heading: 'برنامج هجين من 14 إلى 22 عاماً',
      intro: 'مشاريع حقيقية وإرشاد أسبوعي. المشاركة في البرنامج برسوم.',
      labels: { who: 'لمن', hours: 'الساعات', length: 'المدة', price: 'الرسوم' },
      school: { title: 'العام الدراسي', who: 'طلاب المدارس', hours: '2–3 أسبوعياً', length: 'شهراً بشهر', price: '1,500 دولار أمريكي شهرياً' },
      summer: { title: 'الصيف والجامعة', who: 'طلاب الجامعات، وجميع الطلاب في الصيف', hours: '10–15 أسبوعياً', length: '3 أشهر', price: '4,500 دولار أمريكي إجمالاً' },
      rules: 'نقبل 5 طلاب كحد أقصى شهرياً. يُغلق باب التقديم قبل 7 أيام من بدء كل مجموعة. تسترد الرسوم كاملة إذا ألغيت قبل تاريخ البدء، ولا تُسترد بعده. عمرك أقل من 18 عاماً؟ يجب أن يوافق أحد الوالدين أو ولي الأمر أولاً.',
      remote: {
        title: 'العمل عن بُعد',
        body: 'اعمل على مشاريع حقيقية في شركات تديرها Magenta Networks. تُدار المشاريع عبر Jira وSlack وGitHub، وهي أدوات تستخدمها فرق تقنية حول العالم.',
        items: ['مشاريع شركات حقيقية', 'إدارة المهام في Jira', 'إدارة الإصدارات في GitHub', 'تواصل غير متزامن عبر Slack'],
      },
      mentoring: {
        title: 'الإرشاد والاجتماعات',
        body: 'مراجعات أسبوعية للشيفرة والاستراتيجية مع مرشدين من Magenta Networks. يُختتم البرنامج بيوم عرض نهائي يقدّم فيه المشاركون أعمالهم لفريق Magenta Networks.',
        items: ['مراجعة أسبوعية مع مرشد', 'مرشدون من Magenta Networks', 'يوم العرض النهائي', 'شهادة موثّقة من البرنامج'],
      },
    },
    selection: {
      eyebrow: 'عملية الاختيار',
      heading: 'تقييم من خطوتين',
      intro: 'دقيق وسريع وعادل. أقل من 5 ساعات من وقتك إجمالاً.',
      steps: [
        { label: 'الخطوة الأولى', title: 'اختبار تكيّفي بالذكاء الاصطناعي مدته 20 دقيقة', body: 'تتكيّف الأسئلة مع إجاباتك. أربع مراحل: القدرات العامة، والمعرفة بالمجال، والمهارات الشخصية (الحكم على المواقف)، وملف الاهتمامات.', note: 'مجاني · تحتاج إلى حساب حتى نتمكن من حفظ إجاباتك', badge: 'تقرير الجاهزية بالذكاء الاصطناعي في حسابك' },
        { label: 'الخطوة الثانية', title: 'مهمة عملية خلال 48 ساعة', body: 'مهمة حقيقية على Jira أو GitHub في مسارك، للمرشحين في القائمة المختصرة فقط. تستغرق من ساعتين إلى 4 ساعات، ويقيّمها مهندسون وخبراء استراتيجية من Magenta Networks.', note: 'نتيجتك هي التي تحدد ما إذا كان سيُعرض عليك مكان', badge: 'بالدعوة فقط: أعلى 10% من الدرجات' },
      ],
      cta: 'ابدأ الاختبار المجاني ←',
    },
    faq: {
      eyebrow: 'الأسئلة',
      heading: 'الأسئلة الشائعة',
      list: [
        { q: 'من يمكنه التقديم؟', a: 'الطلاب من عمر 14 إلى 22 عاماً من أي مكان في العالم. يقدّم طلاب الجامعات عبر استمارة البرنامج، أما طلاب المدارس فيجرون بدلاً منها اختبار الجاهزية للتدريب. لا يُشترط معدل دراسي محدد. يُدعى أصحاب أعلى 10% من الدرجات إلى مهمة عملية خلال 48 ساعة، وهذه المهمة هي التي تحدد من يُعرض عليه مكان. إذا كان عمرك أقل من 18 عاماً، فيجب أن يوافق أحد الوالدين أو ولي الأمر قبل انضمامك.' },
        { q: 'كم من الوقت يتطلب البرنامج؟', a: 'طلاب المدارس خلال العام الدراسي: 2–3 ساعات أسبوعياً. طلاب الجامعات وجميع المشاركين في البرنامج الصيفي: 10–15 ساعة أسبوعياً لمدة 3 أشهر. 80% من الوقت عمل عن بُعد على مشاريع حقيقية في شركات تديرها Magenta Networks (باستخدام Jira وSlack وGitHub)، و20% اجتماعات أسبوعية مع مرشدين من Magenta Networks ويوم العرض النهائي.' },
        { q: 'هل هناك تكلفة للتقديم أو المشاركة؟', a: 'الاختبار مجاني. أما البرنامج فهو برسوم يدفعها الطالب. يدفع طلاب المدارس 1,500 دولار أمريكي شهرياً خلال العام الدراسي، شهراً بشهر. ويدفع طلاب الجامعات وجميع المشاركين في البرنامج الصيفي 4,500 دولار أمريكي إجمالاً لمدة 3 أشهر. هذا ليس وظيفة براتب، ولا تقرر الانضمام إلا بعد أن يُعرض عليك مكان.' },
        { q: 'هل أسترد المبلغ إذا ألغيت؟', a: 'نعم، إذا ألغيت قبل تاريخ البدء تسترد المبلغ كاملاً. بعد تاريخ البدء لا نرد الرسوم. لا يؤثر ذلك على حقوقك القانونية كمستهلك.' },
        { q: 'ماذا أحصل عليه بعد انتهاء البرنامج؟', a: 'شهادة موثّقة من برنامج Eduentry.ai، وتقرير مفصّل عن المهارات، وخطاب توصية من Magenta Networks.' },
        { q: 'ما هي مهمة الـ 48 ساعة؟', a: 'يتلقى المرشحون في القائمة المختصرة (أعلى 10% من الدرجات في الاختبار) مهمة حقيقية على Jira أو GitHub تناسب المسار الذي اختاروه. إنها تمرين عملي محدد الوقت وليست امتحاناً، ويستغرق إكمالها من ساعتين إلى 4 ساعات تقريباً.' },
        { q: 'متى تبدأ المجموعة القادمة وما الموعد النهائي للتقديم؟', a: 'تبدأ المجموعة الأولى في 10 يناير 2027. يُغلق باب التقديم قبل 7 أيام من بدء كل مجموعة، لذا فإن الموعد النهائي للمجموعة الأولى هو 3 يناير 2027. نقبل 5 طلاب كحد أقصى شهرياً.' },
        { q: 'بأي لغة الاختبار واستمارة التقديم؟', a: 'استمارة التقديم والاختبار والتقرير باللغة الإنجليزية.' },
      ],
    },
    reading: {
      eyebrow: 'للمزيد من القراءة',
      heading: 'قراءات عن الخبرة العملية',
      intro: 'أبحاث وأدلة عامة عن الخبرة العملية. لم تتناول هذه الدراسات هذا البرنامج.',
      more: 'اقرأ على Eduentry.com ←',
      list: [
        { title: 'بحث OECD: الخبرة العملية المبكرة والمسار المهني', desc: 'ما الذي توصلت إليه OECD بشأن الخبرة العملية المبكرة ونتائج العمل في مرحلة البلوغ.', slug: 'oecd-khubra-amaliyya-mubakkira-nataij-mihniyya', tag: 'بحث' },
        { title: 'بيزا 2025: النتائج والخبرة العملية', desc: 'ما الذي أظهره PISA 2025 في القراءة والرياضيات، وما معناه للطلاب.', slug: 'pisa-2025-khibra-amaliya-istidad-talab', tag: 'بيانات' },
        { title: 'العمل الجزئي للمراهقين', desc: 'ما الذي تقوله أبحاث OECD عن العمل الجزئي أثناء الدراسة.', slug: 'oecd-amal-juzyi-lilmurahiqin-fawayd', tag: 'بحث' },
        { title: 'كيف تجد تدريباً كطالب', desc: 'دليل عملي للتقديم والتواصل مع الشركات.', slug: 'kayfa-tajid-tadrib-ka-talib', tag: 'دليل' },
      ],
    },
    schema: {
      name: 'البرنامج المهني العالمي من Magenta Networks',
      description: 'برنامج هجين برسوم للطلاب من 14 إلى 22 عاماً، يشمل مشاريع حقيقية في شركات تديرها Magenta Networks وإرشاداً أسبوعياً وشهادة. يبدأ باختبار مجاني، ثم مهمة عملية لأصحاب أعلى 10% من الدرجات.',
      serviceType: 'برنامج خبرة عملية',
      schoolOffer: 'العام الدراسي، شهراً بشهر',
      summerOffer: 'الصيف والجامعة، 3 أشهر',
    },
  },

  // ── Russian ─────────────────────────────────────────────────────────────
  ru: {
    ogLocale: 'ru_RU',
    meta: {
      title: 'Международная карьерная программа, 14–22 года (платная) — Eduentry.ai',
      description: 'Платная гибридная программа Magenta Networks для возраста 14–22 года. 1500 долларов США в месяц в учебном году или 4500 долларов США за 3 месяца. Начните с бесплатного теста.',
    },
    hero: {
      badge: ['ПЕРВАЯ ГРУППА: СТАРТ 10 ЯНВАРЯ 2027 ГОДА', 'НЕ БОЛЕЕ 5 МЕСТ'],
      h1: ['Свяжите учёбу', 'с реальными технологическими проектами'],
      intro: [
        'Пройдите 20-минутный ИИ-тест на готовность к стажировке. 10% участников с лучшими результатами переходят к практическому заданию, по которому отбирают в нашу ',
        'платную гибридную программу',
        ' для возраста 14–22 года. Тест бесплатный. Участие в программе стоит 1500 долларов США в месяц в течение учебного года или 4500 долларов США за 3 месяца.',
      ],
      owner: 'Eduentry принадлежит компании Magenta Networks. Проекты выполняются для компаний, которыми она управляет, а не для сторонних работодателей.',
      cta: 'Пройти бесплатный тест (20 мин)',
      ctaSecondary: 'Как устроена программа',
      english: 'Анкета, тест и отчёт — на английском языке.',
      school: ['Учитесь в школе? Вместо этого пройдите ', 'тест для школьников', '. Приём заявок заканчивается 3 января 2027 года.'],
      trust: { runBy: 'Организатор', engine: 'Адаптивный тест на базе Claude AI', tools: 'Работа в Jira и Slack', gdpr: 'Соответствует GDPR' },
    },
    tracks: {
      eyebrow: 'НАПРАВЛЕНИЯ ОЦЕНКИ',
      heading: 'Выберите своё направление',
      intro: 'Тест подстраивается под выбранное направление. Вопросы проверяют умение применять знания, а не память.',
      more: 'Подробнее →',
      list: [
        { title: 'ИИ и разработка ПО', desc: 'Анализ кода, асинхронная работа с git, логика проектирования систем и решение задач интеграции API.', href: '/ru/tekhnologii' },
        { title: 'Аналитика и инженерия данных', desc: 'Python, SQL, конвейеры данных, чтение графиков и принятие решений на основе статистики.', href: '/ru/analiz-dannykh' },
        { title: 'Цифровой рост и маркетинг', desc: 'SEO, создание контента с помощью ИИ, аналитика кампаний, оптимизация воронки и отчёты об эффективности.', href: '/ru/tsifrovoy-marketing' },
        { title: 'Развитие бизнеса и исследование технологий', desc: 'Исследование рынка, деловая коммуникация, анализ конкурентов и написание технических спецификаций.', href: '/ru/biznes' },
      ],
    },
    programme: {
      eyebrow: 'ПРОГРАММА',
      heading: 'Гибридная программа, 14–22 года',
      intro: 'Реальные проекты и еженедельная работа с наставником. Участие платное.',
      labels: { who: 'Для кого', hours: 'Часы', length: 'Срок', price: 'Цена' },
      school: { title: 'Учебный год', who: 'Школьники', hours: '2–3 в неделю', length: 'Помесячно', price: '1500 долларов США в месяц' },
      summer: { title: 'Лето и университет', who: 'Студенты вузов, летом — все желающие', hours: '10–15 в неделю', length: '3 месяца', price: '4500 долларов США за весь срок' },
      rules: 'Не более 5 участников в месяц. Приём заявок закрывается за 7 дней до старта каждой группы. При отмене до даты начала возвращаем всю сумму, после неё возврата нет. Вам нет 18 лет? Сначала нужно согласие родителя или опекуна.',
      remote: {
        title: 'Удалённая работа',
        body: 'Работайте над реальными проектами компаний, которыми управляет Magenta Networks. Вся работа ведётся в Jira, Slack и GitHub — этими инструментами пользуются технологические команды по всему миру.',
        items: ['Реальные проекты компаний', 'Управление задачами в Jira', 'Контроль версий в GitHub', 'Асинхронное общение в Slack'],
      },
      mentoring: {
        title: 'Наставничество и встречи',
        body: 'Еженедельный разбор кода и стратегии с наставниками Magenta Networks. Программа завершается итоговой презентацией, на которой участники показывают свою работу команде Magenta Networks.',
        items: ['Еженедельный разбор с наставником', 'Наставники Magenta Networks', 'Итоговая презентация проекта', 'Подтверждённый сертификат программы'],
      },
    },
    selection: {
      eyebrow: 'КАК ПРОХОДИТ ОТБОР',
      heading: 'Оценка в 2 этапа',
      intro: 'Строго, быстро и честно. Всего меньше 5 часов вашего времени.',
      steps: [
        { label: 'ЭТАП ПЕРВЫЙ', title: 'Адаптивный ИИ-тест на 20 минут', body: 'Вопросы подстраиваются под ваши ответы. Четыре этапа: общие способности, знания по направлению, гибкие навыки (ситуационные задачи) и профиль интересов.', note: 'Бесплатно · Нужен аккаунт, чтобы мы могли сохранить ваши ответы', badge: 'ИИ-отчёт о готовности в вашем аккаунте' },
        { label: 'ЭТАП ВТОРОЙ', title: 'Практическое задание со сроком 48 часов', body: 'Реальная задача в Jira или GitHub по вашему направлению, только для прошедших первый этап отбора. Занимает 2–4 часа. Работы оценивают инженеры и стратеги Magenta Networks.', note: 'От результата зависит, предложат ли вам место', badge: 'Только по приглашению: 10% лучших результатов' },
      ],
      cta: 'Начать бесплатный тест →',
    },
    faq: {
      eyebrow: 'ВОПРОСЫ',
      heading: 'Частые вопросы',
      list: [
        { q: 'Кто может подать заявку?', a: 'Школьники и студенты 14–22 лет из любой страны. Студенты вузов заполняют анкету программы. Школьники вместо этого проходят наш тест на готовность к стажировке. Требований к среднему баллу нет. 10% участников с лучшими результатами получают приглашение на практическое задание со сроком 48 часов, и именно оно определяет, кому предложат место. Если вам нет 18 лет, до начала участия нужно согласие родителя или опекуна.' },
        { q: 'Сколько времени занимает программа?', a: 'Школьники в течение учебного года: 2–3 часа в неделю. Студенты вузов и все участники летней программы: 10–15 часов в неделю в течение 3 месяцев. 80% времени — удалённая работа над реальными проектами компаний, которыми управляет Magenta Networks (Jira, Slack, GitHub). 20% — еженедельные встречи с наставниками Magenta Networks и итоговая презентация.' },
        { q: 'Нужно ли платить за заявку или участие?', a: 'ИИ-тест бесплатный. Программа платная. Школьники платят 1500 долларов США в месяц в течение учебного года, помесячно. Студенты вузов и все участники летней программы платят 4500 долларов США за все 3 месяца. Это не работа с зарплатой, и решение об участии вы принимаете только после того, как вам предложат место.' },
        { q: 'Вернут ли деньги, если я откажусь?', a: 'Да, если вы откажетесь до даты начала: мы вернём всю сумму. После даты начала возврата нет. Это не влияет на ваши законные права потребителя.' },
        { q: 'Что я получу после программы?', a: 'Подтверждённый сертификат программы Eduentry.ai, подробный отчёт о навыках и рекомендацию от Magenta Networks.' },
        { q: 'Что такое 48-часовое задание?', a: 'Участники, прошедшие первый этап отбора (10% с лучшими результатами теста), получают реальную задачу в Jira или GitHub по выбранному направлению. Это практическое упражнение с ограниченным сроком, а не экзамен. На него нужно примерно 2–4 часа.' },
        { q: 'Когда стартует следующая группа и до какого числа подавать заявку?', a: 'Первая группа стартует 10 января 2027 года. Приём заявок закрывается за 7 дней до старта каждой группы, поэтому крайний срок для первой группы — 3 января 2027 года. Мы принимаем не более 5 участников в месяц.' },
        { q: 'На каком языке тест и анкета?', a: 'Анкета, тест и отчёт — на английском языке.' },
      ],
    },
    reading: {
      eyebrow: 'ЧТО ПОЧИТАТЬ',
      heading: 'Материалы об опыте работы',
      intro: 'Общие исследования и руководства об опыте работы. Эти исследования не изучали данную программу.',
      more: 'Читать на Eduentry.com →',
      list: [
        { title: 'Исследование ОЭСР: опыт работы в подростковом возрасте и карьера', desc: 'Что ОЭСР выяснила о раннем опыте работы и результатах во взрослой жизни.', slug: 'oecd-podrostkovaya-praktika-rezultaty-kariery', tag: 'Исследование' },
        { title: 'PISA 2025: результаты и опыт работы', desc: 'Что PISA 2025 показала в чтении и математике и что это значит для учеников.', slug: 'pisa-2025-rabochiy-opyt-gotovnost-uchashchikhsya', tag: 'Данные' },
        { title: 'Стажировка в IT для старшеклассников', desc: 'С чего начать, если опыта программирования нет.', slug: 'it-stazh-dlya-shkolnikov', tag: 'Руководство' },
        { title: 'Как найти стажировку студенту', desc: 'Практическое руководство: заявки и обращение в компании напрямую.', slug: 'kak-nayti-stazhirovku-buduchi-studentom', tag: 'Руководство' },
      ],
    },
    schema: {
      name: 'Международная карьерная программа Magenta Networks',
      description: 'Платная гибридная программа для школьников и студентов 14–22 лет: реальные проекты в компаниях, которыми управляет Magenta Networks, еженедельное наставничество и сертификат. Сначала бесплатный тест, затем практическое задание для 10% участников с лучшими результатами.',
      serviceType: 'Программа получения опыта работы',
      schoolOffer: 'Учебный год, помесячно',
      summerOffer: 'Лето и университет, 3 месяца',
    },
  },

  // ── Chinese ─────────────────────────────────────────────────────────────
  zh: {
    ogLocale: 'zh_CN',
    meta: {
      title: '全球职业实践项目，14至22岁（付费）— Eduentry.ai',
      description: 'Magenta Networks面向14至22岁学生的付费混合式项目。学期内每月1,500美元，或3个月共4,500美元。先参加20分钟的免费测评。',
    },
    hero: {
      badge: ['第一期：2027年1月10日开始', '最多5个名额'],
      h1: ['让学业', '与真实科技项目接轨'],
      intro: [
        '参加20分钟的AI实习准备测评。得分最高的10%将进入实践任务环节，争取我们',
        '付费混合式项目',
        '的名额，面向14至22岁学生。测评免费。项目费用为学期内每月1,500美元，或3个月共4,500美元。',
      ],
      owner: 'Eduentry归Magenta Networks所有。项目来自该公司自己管理的企业，而非外部雇主。',
      cta: '参加免费测评（20分钟）',
      ctaSecondary: '查看项目安排',
      english: '申请表、测评和报告均为英文。',
      school: ['还在上中学？请改为参加', '中学生测评', '。申请截止日期：2027年1月3日。'],
      trust: { runBy: '主办方', engine: '基于Claude AI的自适应测评', tools: '使用Jira和Slack协作', gdpr: '符合GDPR' },
    },
    tracks: {
      eyebrow: '测评方向',
      heading: '选择你的职业方向',
      intro: '测评会根据你选择的方向调整。题目考查的是运用知识的能力，而不是死记硬背。',
      more: '了解更多 →',
      list: [
        { title: '人工智能与软件工程', desc: '代码分析、git异步协作、系统设计逻辑，以及API集成问题的解决。', href: '/zh/keji' },
        { title: '数据分析与数据工程', desc: 'Python、SQL、数据流程推理、图表解读和基于统计的决策。', href: '/zh/shuju' },
        { title: '数字增长与营销', desc: 'SEO、AI内容制作流程、营销活动分析、转化漏斗优化和效果报告。', href: '/zh/yingxiao' },
        { title: '商务拓展与技术研究', desc: '市场调研、商务沟通、竞争分析和技术规格文档写作。', href: '/zh/shangye' },
      ],
    },
    programme: {
      eyebrow: '项目介绍',
      heading: '混合式项目，14至22岁',
      intro: '真实项目加每周导师指导。本项目需要学生付费。',
      labels: { who: '适合对象', hours: '时间', length: '时长', price: '费用' },
      school: { title: '学期内', who: '中学生', hours: '每周2–3小时', length: '按月参加', price: '每月1,500美元' },
      summer: { title: '暑期与大学', who: '大学生；暑期面向所有学生', hours: '每周10–15小时', length: '3个月', price: '共4,500美元' },
      rules: '每月最多录取5名学生。每期开始前7天截止申请。在开始日期之前取消可全额退款，开始之后不予退款。未满18岁？须先征得父母或监护人同意。',
      remote: {
        title: '远程实践',
        body: '参与Magenta Networks所管理企业的真实项目。全程使用Jira、Slack和GitHub进行管理，这些也是全球科技团队使用的工具。',
        items: ['真实企业项目', 'Jira任务管理', 'GitHub版本控制', 'Slack异步沟通'],
      },
      mentoring: {
        title: '导师指导与会议',
        body: '每周与Magenta Networks导师一起复盘代码和策略。项目最后设有成果展示日，学员向Magenta Networks团队展示自己的作品。',
        items: ['每周导师复盘', 'Magenta Networks导师', '成果展示日', '经核实的项目证书'],
      },
    },
    selection: {
      eyebrow: '选拔流程',
      heading: '两步评估',
      intro: '严格、快速、公平。总共所需时间不到5小时。',
      steps: [
        { label: '第一步', title: '20分钟自适应AI测评', body: '题目会根据你的回答调整。共四个阶段：综合能力、专业知识、软技能（情境判断）和兴趣画像。', note: '免费 · 需要注册账户，以便保存你的答案', badge: '账户内可查看AI准备度报告' },
        { label: '第二步', title: '48小时内完成的实践任务', body: '与你所选方向对应的真实Jira或GitHub任务，仅限入围者参加。需要2至4小时，由Magenta Networks的工程师和策略人员评审。', note: '任务结果决定是否向你提供名额', badge: '仅限受邀：得分最高的10%' },
      ],
      cta: '开始免费测评 →',
    },
    faq: {
      eyebrow: '常见问题',
      heading: '大家常问的问题',
      list: [
        { q: '谁可以申请？', a: '世界各地14至22岁的学生均可申请。大学生填写项目申请表；中学生则参加我们的实习准备测评。没有平均成绩要求。得分最高的10%会受邀完成一项48小时内提交的实践任务，由该任务决定向谁提供名额。未满18岁的学生，须先征得父母或监护人同意才能参加。' },
        { q: '项目需要投入多少时间？', a: '中学生在学期内：每周2–3小时。大学生以及暑期项目的所有学员：每周10–15小时，为期3个月。80%的时间是远程参与Magenta Networks所管理企业的真实项目（使用Jira、Slack、GitHub），20%是与Magenta Networks导师的每周会议和成果展示日。' },
        { q: '申请或参加需要付费吗？', a: 'AI测评免费，项目本身需要付费。中学生在学期内每月支付1,500美元，按月参加。大学生以及暑期项目的所有学员，3个月共支付4,500美元。这不是带薪工作。只有在我们向你提供名额之后，你才需要决定是否参加。' },
        { q: '取消后可以退款吗？', a: '可以。在开始日期之前取消，我们全额退款；开始日期之后不予退款。这不影响你作为消费者的法定权利。' },
        { q: '项目结束后能得到什么？', a: '经核实的Eduentry.ai项目证书、一份详细的能力报告，以及Magenta Networks出具的推荐信。' },
        { q: '48小时任务是什么？', a: '入围者（测评得分最高的10%）会收到一项与所选方向对应的真实Jira或GitHub任务。这是有时间限制的实践练习，不是考试，大约需要2至4小时完成。' },
        { q: '下一期什么时候开始？申请截止日期是哪天？', a: '第一期于2027年1月10日开始。每期开始前7天截止申请，因此第一期的截止日期为2027年1月3日。我们每月最多录取5名学生。' },
        { q: '测评和申请表使用什么语言？', a: '申请表、测评和报告均为英文。' },
      ],
    },
    reading: {
      eyebrow: '延伸阅读',
      heading: '关于工作经验的更多内容',
      intro: '关于工作经验的一般性研究和指南。这些研究并未考察本项目。',
      more: '在Eduentry.com阅读 →',
      list: [
        { title: 'OECD研究：青少年工作经验与职业发展', desc: 'OECD对早期工作经验与成年后就业结果的研究发现。', slug: 'oecd-qingshaonian-gongzuo-jingyan-zhiye-chengguo', tag: '研究' },
        { title: 'PISA 2025成绩解读', desc: 'PISA 2025在阅读和数学方面的结果，以及对学生意味着什么。', slug: 'pisa-2025-zhongguo-jiazhang-zhinan', tag: '数据' },
        { title: 'IT与科技实习：高中生入门', desc: '没有编程基础的高中生如何起步。', slug: 'IT-keji-shixi-gaoxiao', tag: '指南' },
        { title: '学生如何找到实习', desc: '关于申请和主动联系企业的实用指南。', slug: 'xuesheng-ru-he-zhao-dao-shixi', tag: '指南' },
      ],
    },
    schema: {
      name: 'Magenta Networks全球职业实践项目',
      description: '面向14至22岁学生的付费混合式项目，包括Magenta Networks所管理企业的真实项目、每周导师指导和证书。先参加免费测评，得分最高的10%再完成实践任务。',
      serviceType: '工作实践项目',
      schoolOffer: '学期内，按月参加',
      summerOffer: '暑期与大学，3个月',
    },
  },
}
