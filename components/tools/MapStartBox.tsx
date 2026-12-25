import Link from 'next/link'
import GuestAcademicStartForm from '@/app/academic-assessment/GuestAcademicStartForm'
import { SAMPLE_REPORT_PATHS } from '@/components/sample-report/paths'
import { MAP_START_STRINGS } from '@/lib/map-start-i18n'
import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'

/** Start the free academic test without leaving a MAP page. */
export default function MapStartBox({ locale = 'en', title }: { locale?: AssessmentLocale; title?: string }) {
  const s = MAP_START_STRINGS[locale]
  return (
    <aside
      data-map-start
      dir={locale === 'ar' ? 'rtl' : undefined}
      className="not-prose @container rounded-3xl border border-[#c7d2fe] bg-[#eef2ff] p-6 sm:p-8 print:hidden"
    >
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 @xl:grid-cols-2 @xl:gap-8 @xl:items-center">
        <div>
          <p className="text-xl font-bold text-[#1d1d1f] leading-snug text-balance">{title ?? s.title}</p>
          <p className="mt-2 text-sm text-[#515154] leading-relaxed">{s.body}</p>
          <Link href={SAMPLE_REPORT_PATHS[locale]} className="inline-block mt-3 text-sm font-semibold text-[#4F46E5] hover:underline">{s.sample}</Link>
        </div>
        <GuestAcademicStartForm locale={locale} />
      </div>
      <p className="mt-5 text-xs text-[#636366] leading-relaxed">{s.note}</p>
    </aside>
  )
}
