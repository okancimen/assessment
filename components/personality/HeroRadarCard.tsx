import { getPersonalityI18n } from '@/lib/personality-i18n'
import type { SampleLocale } from '@/lib/sample-personality-i18n'
import {
  SAMPLE_TRAIT_SCORES, SAMPLE_TOP_STRENGTHS, SAMPLE_CHILD_NAME, SAMPLE_CHILD_AGE,
} from '@/lib/sample-personality'
import TraitScale from './TraitScale'
import VirtueWeb from './VirtueWeb'

// ── Card chrome strings per locale ────────────────────────────────────────────
interface CardStrings {
  sampleReport: string
  profileTitle: string
}
const CARD: Record<SampleLocale, CardStrings> = {
  en: { sampleReport: 'Sample report', profileTitle: 'Character profile · 6 virtues' },
  tr: { sampleReport: 'Örnek rapor', profileTitle: 'Karakter profili · 6 erdem' },
  es: { sampleReport: 'Informe de ejemplo', profileTitle: 'Perfil de carácter · 6 virtudes' },
  fr: { sampleReport: 'Rapport exemple', profileTitle: 'Profil de caractère · 6 vertus' },
  ar: { sampleReport: 'تقرير نموذجي', profileTitle: 'ملف الشخصية · 6 فضائل' },
  ru: { sampleReport: 'Пример отчёта', profileTitle: 'Профиль характера · 6 добродетелей' },
  zh: { sampleReport: '示例报告', profileTitle: '性格画像 · 6大美德' },
}

export default function HeroRadarCard({ locale }: { locale: SampleLocale }) {
  const t = getPersonalityI18n(locale)
  const c = CARD[locale]

  return (
    <div className="block mt-8 lg:mt-0" dir={t.dir}>
      <div data-hero-web className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
        <p className="text-xs text-gray-500">{c.sampleReport}</p>
        <p className="text-lg font-bold tracking-tight text-gray-900 mt-1">{SAMPLE_CHILD_NAME} · {t.ageLabel(SAMPLE_CHILD_AGE)}</p>
        <p className="text-sm text-gray-500 mt-0.5 mb-4">{c.profileTitle}</p>

        <VirtueWeb scores={SAMPLE_TRAIT_SCORES} virtueNames={t.virtueNames} label={c.profileTitle} />

        <h3 className="text-xs font-medium text-gray-500 mt-5 mb-2">{t.topStrengthsTitle}</h3>
        <ul className="space-y-2">
          {SAMPLE_TOP_STRENGTHS.map((trait) => (
            <li key={trait}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-medium text-gray-900">{t.traitLabels[trait]}</span>
                <span className="font-bold text-gray-900 tabular-nums">{SAMPLE_TRAIT_SCORES[trait].toFixed(1)}</span>
              </div>
              <TraitScale score={SAMPLE_TRAIT_SCORES[trait]} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
