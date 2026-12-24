import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { createAdminClient } from '@/lib/supabase/admin'
import { isUuid } from '@/lib/admin-api'
import { fmt } from '@/lib/assessment-i18n/format'
import { toAssessmentLocale } from '@/lib/assessment-i18n/locales'
import { GUARDIAN_MESSAGES } from '@/lib/internship-i18n/guardian'

export const metadata: Metadata = {
  title: { absolute: 'Eduentry' },
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
}

/** Opened from the email to a parent. Agreeing needs a click, so mail scanners that open links cannot agree. */
export default async function GuardianPage({ params, searchParams }: {
  params: Promise<{ token: string }>
  searchParams: Promise<{ error?: string }>
}) {
  const { token } = await params
  const { error: failed } = await searchParams
  if (!isUuid(token)) notFound()

  const { data } = await createAdminClient()
    .from('guardian_consents')
    .select('guardian_name, confirmed_at, assessments(*, children(name))')
    .eq('token', token)
    .maybeSingle()
  if (!data) notFound()

  const assessment = data.assessments as unknown as { locale?: string; children: { name: string } | null } | null
  const locale = toAssessmentLocale(assessment?.locale)
  const m = GUARDIAN_MESSAGES[locale]
  const v = { name: assessment?.children?.name ?? '', guardian: data.guardian_name }

  return (
    <main lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg bg-white rounded-3xl border border-[#d2d2d7] p-8 space-y-5">
        <p className="text-sm text-[#6e6e73]">Eduentry · {m.pageTitle}</p>
        {data.confirmed_at ? (
          <>
            <h1 className="text-2xl font-bold text-[#1d1d1f]">{m.doneTitle}</h1>
            <p className="text-sm text-[#1d1d1f] leading-relaxed">{fmt(m.doneText, v)}</p>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-[#1d1d1f]">{fmt(m.heading, v)}</h1>
            <p className="text-sm text-[#1d1d1f] leading-relaxed">{fmt(m.intro, v)}</p>
            <ul className="space-y-3 list-disc ps-5 text-sm text-[#1d1d1f] leading-relaxed">
              {m.terms.map((t) => <li key={t}>{fmt(t, v)}</li>)}
            </ul>
            {failed && <p role="alert" className="text-sm text-red-600">{m.error}</p>}
            <form action={`/api/guardian/${token}`} method="POST">
              <button type="submit" className="w-full bg-[#4F46E5] hover:bg-[#4338CA] text-white px-6 py-3.5 rounded-full font-semibold text-sm transition-colors">
                {m.agree}
              </button>
            </form>
            <p className="text-xs text-[#6e6e73] leading-relaxed">{m.notYou}</p>
          </>
        )}
      </div>
    </main>
  )
}
