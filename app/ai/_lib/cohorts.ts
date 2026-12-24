import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'

/**
 * Start dates of the fellowship groups, oldest first (YYYY-MM-DD).
 * This is the only place to add one: all seven fellowship pages follow it.
 * Applications close DEADLINE_DAYS before each start. After the last deadline
 * the pages say that the next date has not been announced yet.
 */
const COHORT_STARTS = ['2027-01-10']
const DEADLINE_DAYS = 7
const DAY = 24 * 60 * 60 * 1000

/** The first group that still accepts applications. The deadline day itself counts, in UTC. */
function openCohort(now: number) {
  const index = COHORT_STARTS.findIndex((s) => now < Date.parse(s) - (DEADLINE_DAYS - 1) * DAY)
  if (index === -1) return null
  const start = Date.parse(COHORT_STARTS[index])
  return { number: index + 1, start, deadline: start - DEADLINE_DAYS * DAY }
}

const DATE_LOCALE: Record<AssessmentLocale, string> = {
  en: 'en-GB', tr: 'tr-TR', es: 'es-ES', fr: 'fr-FR', ar: 'ar-EG-u-nu-latn', ru: 'ru-RU', zh: 'zh-CN',
}

function formatDate(time: number, locale: AssessmentLocale): string {
  const text = new Intl.DateTimeFormat(DATE_LOCALE[locale], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(time)
  return locale === 'ru' ? text.replace(/\s?г\.$/, ' года') : text
}

interface CohortText {
  /** Shown in capitals above the page title. */
  badge: string
  /** Short line under the main buttons. */
  deadline: string
  /** Answer to "When does the next group start?" */
  faq: string
}

const OPEN: Record<AssessmentLocale, (n: number, start: string, deadline: string) => CohortText> = {
  en: (n, start, deadline) => ({
    badge: `Cohort ${n}: starts ${start}`,
    deadline: `Applications close ${deadline}.`,
    faq: `Cohort ${n} starts on ${start}. Applications close ${DEADLINE_DAYS} days before each cohort starts, so the deadline for Cohort ${n} is ${deadline}. We take up to 5 students a month.`,
  }),
  tr: (n, start, deadline) => ({
    badge: `${n}. grup: başlangıç ${start}`,
    deadline: `Son başvuru: ${deadline}.`,
    faq: `${n}. grubun başlangıç tarihi: ${start}. Başvurular her grubun başlangıcından ${DEADLINE_DAYS} gün önce kapanır; ${n}. grup için son başvuru tarihi: ${deadline}. Her ay en fazla 5 öğrenci alıyoruz.`,
  }),
  es: (n, start, deadline) => ({
    badge: `Grupo ${n}: empieza el ${start}`,
    deadline: `Las solicitudes se cierran el ${deadline}.`,
    faq: `El grupo ${n} empieza el ${start}. Las solicitudes se cierran ${DEADLINE_DAYS} días antes del inicio de cada grupo, así que la fecha límite para el grupo ${n} es el ${deadline}. Admitimos hasta 5 estudiantes al mes.`,
  }),
  fr: (n, start, deadline) => ({
    badge: `Groupe ${n} : début le ${start}`,
    deadline: `Clôture des candidatures : ${deadline}.`,
    faq: `Le groupe ${n} commence le ${start}. Les candidatures sont closes ${DEADLINE_DAYS} jours avant le début de chaque groupe : la date limite pour le groupe ${n} est donc le ${deadline}. Nous acceptons 5 participants maximum par mois.`,
  }),
  ar: (n, start, deadline) => ({
    badge: `المجموعة ${n}: تبدأ في ${start}`,
    deadline: `يُغلق باب التقديم في ${deadline}.`,
    faq: `تبدأ المجموعة ${n} في ${start}. يُغلق باب التقديم قبل ${DEADLINE_DAYS} أيام من بدء كل مجموعة، لذا فإن الموعد النهائي للمجموعة ${n} هو ${deadline}. نقبل 5 طلاب كحد أقصى شهرياً.`,
  }),
  ru: (n, start, deadline) => ({
    badge: `Группа ${n}: старт ${start}`,
    deadline: `Приём заявок заканчивается ${deadline}.`,
    faq: `Группа ${n} стартует ${start}. Приём заявок закрывается за ${DEADLINE_DAYS} дней до старта каждой группы, поэтому крайний срок для группы ${n} — ${deadline}. Мы принимаем не более 5 участников в месяц.`,
  }),
  zh: (n, start, deadline) => ({
    badge: `第${n}期：${start}开始`,
    deadline: `申请截止日期：${deadline}。`,
    faq: `第${n}期于${start}开始。每期开始前${DEADLINE_DAYS}天截止申请，因此第${n}期的截止日期为${deadline}。我们每月最多录取5名学生。`,
  }),
}

const NOT_ANNOUNCED: Record<AssessmentLocale, CohortText> = {
  en: {
    badge: 'Next cohort: date to be announced',
    deadline: 'The next start date has not been announced yet.',
    faq: `The next start date has not been announced yet. We will publish it on this page. Applications close ${DEADLINE_DAYS} days before each cohort starts, and we take up to 5 students a month. You can take the free test now.`,
  },
  tr: {
    badge: 'Sonraki grup: tarih duyurulacak',
    deadline: 'Bir sonraki başlangıç tarihi henüz duyurulmadı.',
    faq: `Bir sonraki başlangıç tarihi henüz duyurulmadı. Tarihi bu sayfada yayımlayacağız. Başvurular her grubun başlangıcından ${DEADLINE_DAYS} gün önce kapanır ve her ay en fazla 5 öğrenci alıyoruz. Ücretsiz testi şimdi çözebilirsin.`,
  },
  es: {
    badge: 'Próximo grupo: fecha por anunciar',
    deadline: 'La próxima fecha de inicio aún no se ha anunciado.',
    faq: `La próxima fecha de inicio aún no se ha anunciado. La publicaremos en esta página. Las solicitudes se cierran ${DEADLINE_DAYS} días antes del inicio de cada grupo y admitimos hasta 5 estudiantes al mes. Ya puedes hacer el test gratuito.`,
  },
  fr: {
    badge: 'Prochain groupe : date à venir',
    deadline: 'La prochaine date de début n’a pas encore été annoncée.',
    faq: `La prochaine date de début n’a pas encore été annoncée. Nous la publierons sur cette page. Les candidatures sont closes ${DEADLINE_DAYS} jours avant le début de chaque groupe et nous acceptons 5 participants maximum par mois. Vous pouvez déjà passer le test gratuit.`,
  },
  ar: {
    badge: 'المجموعة القادمة: سيُعلن عن الموعد لاحقاً',
    deadline: 'لم يُعلن بعد عن موعد البدء القادم.',
    faq: `لم يُعلن بعد عن موعد البدء القادم، وسننشره في هذه الصفحة. يُغلق باب التقديم قبل ${DEADLINE_DAYS} أيام من بدء كل مجموعة، ونقبل 5 طلاب كحد أقصى شهرياً. يمكنك إجراء الاختبار المجاني الآن.`,
  },
  ru: {
    badge: 'Следующая группа: дата будет объявлена',
    deadline: 'Дата старта следующей группы пока не объявлена.',
    faq: `Дата старта следующей группы пока не объявлена. Мы опубликуем её на этой странице. Приём заявок закрывается за ${DEADLINE_DAYS} дней до старта каждой группы, мы принимаем не более 5 участников в месяц. Бесплатный тест можно пройти уже сейчас.`,
  },
  zh: {
    badge: '下一期：日期待公布',
    deadline: '下一期的开始日期尚未公布。',
    faq: `下一期的开始日期尚未公布，我们会在本页面发布。每期开始前${DEADLINE_DAYS}天截止申请，每月最多录取5名学生。您现在就可以参加免费测评。`,
  },
}

/** Call while rendering, not at module level, so the text changes on the day. */
export function cohortText(locale: AssessmentLocale, now = Date.now()): CohortText {
  const cohort = openCohort(now)
  const text = cohort
    ? OPEN[locale](cohort.number, formatDate(cohort.start, locale), formatDate(cohort.deadline, locale))
    : NOT_ANNOUNCED[locale]
  return { ...text, badge: text.badge.toLocaleUpperCase(DATE_LOCALE[locale]) }
}
