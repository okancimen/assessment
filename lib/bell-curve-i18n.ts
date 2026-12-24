import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'

interface BellCurveStrings {
  title: string
  sample: string
  overall: string
  /** Short band names for the scale under the curve, Needs Support → Exceptional. */
  bands: [string, string, string, string, string]
  percentile: (n: number) => string
  note: string
}

function englishOrdinal(n: number): string {
  const tens = n % 100
  if (tens >= 11 && tens <= 13) return `${n}th`
  return `${n}${({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[n % 10] ?? 'th'}`
}

export const BELL_CURVE_STRINGS: Record<AssessmentLocale, BellCurveStrings> = {
  en: {
    title: 'Score distribution',
    sample: 'Sample',
    overall: 'Overall',
    bands: ['Needs Support', 'Below Avg', 'Average', 'Above Avg', 'Exceptional'],
    percentile: (n) => `${englishOrdinal(n)} percentile`,
    note: 'Percentiles are estimated from a standard bell curve with an average of 100.',
  },
  tr: {
    title: 'Puan dağılımı',
    sample: 'Örnek',
    overall: 'Genel',
    bands: ['Destek', 'Ort. altı', 'Ortalama', 'Ort. üstü', 'Olağanüstü'],
    percentile: (n) => `${n}. yüzdelik dilim`,
    note: 'Yüzdelik dilimler, ortalaması 100 olan standart çan eğrisine göre tahmin edilir.',
  },
  es: {
    title: 'Distribución de puntuaciones',
    sample: 'Ejemplo',
    overall: 'Global',
    bands: ['Apoyo', 'Bajo media', 'Media', 'Sobre media', 'Excepcional'],
    percentile: (n) => `Percentil ${n}`,
    note: 'Los percentiles se estiman a partir de una curva normal estándar con media 100.',
  },
  fr: {
    title: 'Distribution des scores',
    sample: 'Exemple',
    overall: 'Global',
    bands: ['Soutien', 'Sous moy.', 'Moyenne', 'Sur moy.', 'Exceptionnel'],
    percentile: (n) => `${n}${n === 1 ? 'er' : 'e'} percentile`,
    note: 'Les percentiles sont estimés à partir d’une courbe normale standard de moyenne 100.',
  },
  ar: {
    title: 'توزيع الدرجات',
    sample: 'نموذج',
    overall: 'الإجمالي',
    bands: ['يحتاج دعماً', 'دون المتوسط', 'المتوسط', 'فوق المتوسط', 'استثنائي'],
    percentile: (n) => `المئين ${n}`,
    note: 'تُقدَّر المئينات وفق منحنى التوزيع الطبيعي المعياري بمتوسط 100.',
  },
  ru: {
    title: 'Распределение баллов',
    sample: 'Пример',
    overall: 'Общий',
    bands: ['Поддержка', 'Ниже ср.', 'Средний', 'Выше ср.', 'Исключит.'],
    percentile: (n) => `${n}-й процентиль`,
    note: 'Процентили оцениваются по стандартной кривой нормального распределения со средним 100.',
  },
  zh: {
    title: '分数分布',
    sample: '示例',
    overall: '总分',
    bands: ['需要帮助', '低于平均', '平均水平', '高于平均', '卓越表现'],
    percentile: (n) => `第 ${n} 百分位`,
    note: '百分位根据平均分为 100 的标准正态曲线估算。',
  },
}
