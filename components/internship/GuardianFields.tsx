'use client'

import type { GuardianInput, GuardianProblem } from '@/lib/guardian'
import type { GuardianStrings } from '@/lib/internship-i18n/forms'

export function guardianErrorText(t: GuardianStrings, problem: GuardianProblem): string {
  return { name: t.nameRequired, email: t.emailRequired, own: t.emailOwn, confirm: t.confirmRequired }[problem]
}

/** Parent details, shown only when the date of birth makes the applicant younger than 18. */
export default function GuardianFields({ t, value, onChange, labelCls, inputCls }: {
  t: GuardianStrings
  value: GuardianInput
  onChange: (value: GuardianInput) => void
  labelCls: string
  inputCls: string
}) {
  return (
    <fieldset className="rounded-lg border border-white/[0.12] p-4 space-y-4">
      <legend className="px-1.5 text-sm font-semibold text-white">{t.title}</legend>
      <p className="text-sm text-white/60 leading-relaxed">{t.intro}</p>
      <div>
        <label htmlFor="guardian-name" className={labelCls}>{t.name}</label>
        <input
          id="guardian-name" type="text" required maxLength={120} value={value.name}
          onChange={(e) => onChange({ ...value, name: e.target.value })}
          className={inputCls} placeholder={t.namePlaceholder}
        />
      </div>
      <div>
        <label htmlFor="guardian-email" className={labelCls}>{t.email}</label>
        <input
          id="guardian-email" type="email" dir="ltr" required value={value.email}
          onChange={(e) => onChange({ ...value, email: e.target.value })}
          className={inputCls} placeholder={t.emailPlaceholder}
        />
      </div>
      <label className="flex items-start gap-3 cursor-pointer text-sm text-white/60 leading-relaxed">
        <input
          type="checkbox" checked={value.confirmed}
          onChange={(e) => onChange({ ...value, confirmed: e.target.checked })}
          className="mt-1 w-4 h-4 flex-shrink-0 accent-[#4F46E5]"
        />
        <span>{t.confirm}</span>
      </label>
    </fieldset>
  )
}
