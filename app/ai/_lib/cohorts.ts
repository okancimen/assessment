import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'

/**
 * Start dates of the fellowship groups, counted from FIRST_START with one every
 * GAP_DAYS. The first group that runs is FIRST_INDEX. All seven fellowship pages follow this file.
 * Applications close DEADLINE_DAYS before each start; then the next group is shown.
 */
const FIRST_START = Date.parse('2027-01-10')
/** Cohort 1 (10 January 2027) was called off: the programme opens with cohort 2, on 19 February 2027. */
const FIRST_INDEX = 1
const GAP_DAYS = 40
const DEADLINE_DAYS = 7
const DAY = 24 * 60 * 60 * 1000

/** The first group that still accepts applications. The deadline day itself counts, in UTC. */
function openCohort(now: number) {
  const firstClosed = FIRST_START - (DEADLINE_DAYS - 1) * DAY
  const index = Math.max(FIRST_INDEX, Math.floor((now - firstClosed) / (GAP_DAYS * DAY)) + 1)
  const start = FIRST_START + index * GAP_DAYS * DAY
  return { number: index + 1, start, deadline: start - DEADLINE_DAYS * DAY }
}

/** The next groups that have not started yet, for the admin cohort list. */
export function upcomingCohorts(count: number, now = Date.now()) {
  const today = Math.floor(now / DAY) * DAY
  const first = Math.max(FIRST_INDEX, Math.ceil((today - FIRST_START) / (GAP_DAYS * DAY)))
  return Array.from({ length: count }, (_, i) => ({
    name: `Fellowship cohort ${first + i + 1}`,
    start_date: new Date(FIRST_START + (first + i) * GAP_DAYS * DAY).toISOString().slice(0, 10),
  }))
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

const TEXT: Record<AssessmentLocale, (n: number, start: string, deadline: string) => CohortText> = {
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

/** Call while rendering, not at module level, so the text changes on the day. */
export function cohortText(locale: AssessmentLocale, now = Date.now()): CohortText {
  const cohort = openCohort(now)
  const text = TEXT[locale](cohort.number, formatDate(cohort.start, locale), formatDate(cohort.deadline, locale))
  return { ...text, badge: text.badge.toLocaleUpperCase(DATE_LOCALE[locale]) }
}
