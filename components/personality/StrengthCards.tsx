import type { PersonalityI18n } from '@/lib/personality-i18n'
import { TRAIT_VIRTUE, type Trait } from '@/lib/personality-questions'
import TraitScale from './TraitScale'

interface StrengthCardsProps {
  title: string
  traits: Trait[]
  scores: Record<string, number>
  t: PersonalityI18n
}

/** Top strengths or areas to nurture, one block per trait. */
export default function StrengthCards({ title, traits, scores, t }: StrengthCardsProps) {
  return (
    <section className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-8">
      <h2 className="text-base font-semibold text-gray-900 mb-5">{title}</h2>
      <div className={`grid gap-x-8 gap-y-6 ${traits.length > 2 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
        {traits.map((trait) => (
          <div key={trait} className="flex flex-col break-inside-avoid">
            <p className="text-xs text-gray-500">{t.virtueNames[TRAIT_VIRTUE[trait]] ?? TRAIT_VIRTUE[trait]}</p>
            <div className="flex items-baseline justify-between gap-3 mt-1">
              <h3 className="text-lg font-bold tracking-tight text-gray-900">{t.traitLabels[trait]}</h3>
              {scores[trait] != null && <span className="text-lg font-bold text-gray-900 tabular-nums">{scores[trait].toFixed(1)}</span>}
            </div>
            {scores[trait] != null && <TraitScale score={scores[trait]} />}
            <p className="text-sm text-gray-600 leading-relaxed mt-2">{t.traitDescriptions[trait]}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
