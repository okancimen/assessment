import type { PersonalityI18n } from '@/lib/personality-i18n'
import type { Trait } from '@/lib/personality-questions'
import { traitsByVirtue } from '@/lib/personality-virtues'
import TraitScale from './TraitScale'
import VirtueWeb from './VirtueWeb'

interface StrengthsProfileProps {
  scores: Record<string, number>
  avg?: Record<string, number> | null
  siblingAvg?: Record<string, number> | null
  avgLabel: string
  t: PersonalityI18n
}

/** Six-point web as the overview, with every assessed trait on its own scale below it. */
export default function StrengthsProfile({ scores, avg, siblingAvg, avgLabel, t }: StrengthsProfileProps) {
  return (
    <section data-profile className="@container bg-white rounded-3xl border border-gray-100 p-5 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 mb-6">
        <h2 className="text-base font-semibold text-gray-900">{t.strengthsSection}</h2>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-gray-500">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-indigo-600" />{t.traitScore} (1–5)</span>
          {avg && <span className="flex items-center gap-1.5"><span className="w-0.5 h-3.5 rounded-full bg-gray-500" />{avgLabel}</span>}
          {siblingAvg && <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full border-2 border-teal-600" />{t.avgLabel}</span>}
        </div>
      </div>
      <VirtueWeb scores={scores} avg={avg} virtueNames={t.virtueNames} label={t.strengthsSection} />
      <div className="grid gap-x-14 gap-y-9 mt-8 @xl:grid-cols-2">
        {traitsByVirtue(scores).map(({ virtue, traits }) => (
          <div key={virtue} className="break-inside-avoid">
            <h3 className="text-sm font-semibold text-gray-900 border-b border-gray-100 pb-2 mb-4">{t.virtueNames[virtue] ?? virtue}</h3>
            <ul className="space-y-4">
              {traits.map((trait: Trait) => (
                <li key={trait}>
                  <div className="flex items-baseline justify-between gap-3 mb-1">
                    <span className="text-sm text-gray-700">{t.traitLabels[trait]}</span>
                    <span className="text-sm font-semibold text-gray-900 tabular-nums">
                      {scores[trait].toFixed(1)}
                      {avg?.[trait] != null && <span className="sr-only">, {avgLabel} {avg[trait].toFixed(1)}</span>}
                      {siblingAvg?.[trait] != null && <span className="sr-only">, {t.avgLabel} {siblingAvg[trait].toFixed(1)}</span>}
                    </span>
                  </div>
                  <TraitScale score={scores[trait]} avg={avg?.[trait]} siblingAvg={siblingAvg?.[trait]} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
