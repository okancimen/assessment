import { SUBJECTS } from '@/types'
import { bandIndex } from '@/lib/assessment-i18n/format'
import { getAssessmentStrings } from '@/lib/assessment-i18n'
import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'
import { SAMPLE_OVERALL, SAMPLE_SCORES } from './BellCurve'
import ScoreRow from './ScoreRow'

interface SampleResultCardProps {
  locale?: AssessmentLocale
  label: string
  person: string
  poweredBy: string
}

/** Dark sample card on the home pages. Shows the same scores as the bell curve beside it. */
export default function SampleResultCard({ locale = 'en', label, person, poweredBy }: SampleResultCardProps) {
  const t = getAssessmentStrings(locale)
  return (
    <div data-sample-card className="bg-[#1d1d1f] rounded-3xl border border-[#424245] p-5 w-full">
      <p className="text-xs text-[#a1a1a7]">{label}</p>
      <div className="flex items-end justify-between gap-3 mt-1 mb-5">
        <p className="text-base font-semibold text-white">{person}</p>
        <div className="flex items-center gap-2.5">
          <span className="text-sm text-[#a1a1a7]">{t.bands[bandIndex(SAMPLE_OVERALL)]}</span>
          <span className="text-4xl leading-none font-bold tracking-tight text-white tabular-nums">{SAMPLE_OVERALL}</span>
        </div>
      </div>
      <div className="space-y-2.5">
        {SUBJECTS.map((subject, i) => (
          <ScoreRow key={subject} n={i + 1} label={t.subjectsShort[subject]} score={SAMPLE_SCORES[subject]} dark />
        ))}
      </div>
      <p className="mt-4 pt-4 border-t border-[#424245] text-xs text-[#a1a1a7]">{poweredBy}</p>
    </div>
  )
}
