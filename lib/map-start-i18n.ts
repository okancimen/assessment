import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'

interface MapStartStrings { title: string; body: string; note: string; sample: string }

/** Text of the start box on the NWEA MAP pages. */
export const MAP_START_STRINGS: Record<AssessmentLocale, MapStartStrings> = {
  en: {
    title: 'You have the MAP score. Now find out what’s behind it.',
    body: 'Our free test covers English, math, verbal and non-verbal reasoning. You see a score for each subject, then which topics are strong and which need work.',
    note: 'This is a separate test: it does not give a RIT score and is not connected to NWEA. Topic details need a free account.',
    sample: 'See a sample report',
  },
  tr: {
    title: 'MAP puanını biliyorsunuz. Şimdi arkasında ne olduğunu görün.',
    body: 'Ücretsiz testimiz Türkçe, matematik, sözel ve sözel olmayan akıl yürütmeyi kapsar. Her dersin puanını, ardından güçlü konuları ve çalışılması gerekenleri görürsünüz.',
    note: 'Bu ayrı bir testtir: RIT puanı vermez ve NWEA ile bağlantılı değildir. Konu ayrıntıları için ücretsiz hesap gerekir.',
    sample: 'Örnek raporu görün',
  },
  es: {
    title: 'Ya tienes la puntuación MAP. Ahora descubre qué hay detrás.',
    body: 'Nuestra prueba gratuita cubre lengua, matemáticas y razonamiento verbal y no verbal. Ves la puntuación de cada materia y, después, qué temas domina y cuáles debe reforzar.',
    note: 'Es una prueba distinta: no da una puntuación RIT ni está vinculada a NWEA. El detalle por temas requiere una cuenta gratuita.',
    sample: 'Ver un informe de ejemplo',
  },
  fr: {
    title: 'Vous avez le score MAP. Découvrez ce qu’il y a derrière.',
    body: 'Notre test gratuit couvre le français, les maths et le raisonnement verbal et non verbal. Vous voyez le score de chaque matière, puis les thèmes maîtrisés et ceux à travailler.',
    note: 'C’est un test distinct : il ne donne pas de score RIT et n’est pas lié à NWEA. Le détail par thème demande un compte gratuit.',
    sample: 'Voir un exemple de rapport',
  },
  ar: {
    title: 'لديك درجة MAP. اعرف الآن ما وراءها.',
    body: 'يغطي اختبارنا المجاني اللغة العربية والرياضيات والتفكير اللفظي وغير اللفظي. سترى درجة كل مادة، ثم الموضوعات القوية وتلك التي تحتاج إلى تدريب.',
    note: 'هذا اختبار منفصل: لا يعطي درجة RIT ولا يرتبط بـ NWEA. تحتاج تفاصيل الموضوعات إلى حساب مجاني.',
    sample: 'شاهد نموذجاً للتقرير',
  },
  ru: {
    title: 'Балл MAP у вас есть. Узнайте, что за ним стоит.',
    body: 'Наш бесплатный тест охватывает русский язык, математику, вербальное и невербальное мышление. Вы увидите балл по каждому предмету, а затем сильные темы и те, над которыми стоит поработать.',
    note: 'Это отдельный тест: он не даёт балл RIT и не связан с NWEA. Для разбора по темам нужен бесплатный аккаунт.',
    sample: 'Посмотреть пример отчёта',
  },
  zh: {
    title: '已经有了MAP分数，再看看分数背后的原因。',
    body: '我们的免费测评涵盖语文、数学、语言推理和非语言推理。您会看到每一科的分数，以及哪些知识点掌握得好、哪些需要加强。',
    note: '这是一项独立的测评，不提供RIT分数，也与NWEA无关。查看知识点详情需要免费账户。',
    sample: '查看示例报告',
  },
}

/** English slugs of the MAP articles that carry the start box. */
const MAP_POST_SLUGS = new Set([
  'nwea-map-scores-explained', 'nwea-map-percentile-chart-2026', 'nwea-map-score-dropped', 'nwea-map-test-prep',
  'how-to-improve-map-reading-score', 'how-to-improve-map-math-score', 'nwea-map-growth-norms',
  'map-score-global-benchmark', 'cogat-vs-nwea-map-gifted',
])
/** These have the box inside the article, right after the score tables. */
const INLINE_BOX_SLUGS = new Set(['nwea-map-scores-explained', 'nwea-map-percentile-chart-2026'])

/** Where a post shows the start box. Pass the English slug (contentSlug for translations). */
export function mapBoxPlacement(englishSlug: string | undefined): 'inline' | 'end' | null {
  if (!englishSlug || !MAP_POST_SLUGS.has(englishSlug)) return null
  return INLINE_BOX_SLUGS.has(englishSlug) ? 'inline' : 'end'
}
