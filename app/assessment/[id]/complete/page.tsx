import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { isAdminEmail } from '@/lib/admin'
import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'
import CompleteClient from './CompleteClient'
import { INTERNSHIP_STRINGS } from '@/lib/internship-i18n/test'
import { fmt } from '@/lib/assessment-i18n/format'
import { getAssessmentStrings } from '@/lib/assessment-i18n'
import { toAssessmentLocale } from '@/lib/assessment-i18n/locales'

export default async function CompletePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const db = createAdminClient()

  const { data: assessment } = await db
    .from('assessments')
    .select('*, children(parent_id, student_user_id, name)')
    .eq('id', id)
    .single()

  if (!assessment) notFound()

  const locale = toAssessmentLocale(assessment.locale)
  const t = getAssessmentStrings(locale)

  const isGuest = !assessment.child_id && !!assessment.guest_token

  if (isGuest) {
    // No server-side token check — guest auth validated in API route via X-Guest-Token header
    if (assessment.status === 'completed') redirect(`/assessment/${id}/results`)
    return <CompleteClient assessmentId={id} childName={assessment.guest_name ?? t.yourChild} locale={locale} t={t} />
  }

  if (!user) redirect('/auth/login')

  const adminMode = isAdminEmail(user.email)
  const child = assessment.children as unknown as { parent_id: string; student_user_id: string | null; name: string }
  const isInternship = assessment.assessment_type === 'internship' || assessment.assessment_type === 'internship_university'

  const authorized = adminMode || (isInternship
    ? child.parent_id === user.id || child.student_user_id === user.id
    : child.parent_id === user.id)

  if (!authorized) redirect('/dashboard')

  if (assessment.status === 'completed') redirect(`/assessment/${id}/results`)

  if (isInternship) {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eduentry.com'
    await fetch(`${siteUrl}/api/assessment/${id}/complete`, { method: 'POST' }).catch(() => {})
    const s = INTERNSHIP_STRINGS[locale]
    return (
      <div lang={s.lang} dir={s.dir} className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-4">
        <div className="w-full max-w-lg">
          <div className="bg-white rounded-3xl border border-[#d2d2d7] overflow-hidden">
            <div className="h-1.5 bg-gradient-to-r from-[#4F46E5] via-emerald-400 to-[#4F46E5]" />
            <div className="p-10 text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-emerald-50 border-4 border-emerald-100 flex items-center justify-center mx-auto">
                <svg className="w-9 h-9 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-[#1d1d1f] tracking-tight">{fmt(s.complete.title, { name: child.name.split(' ')[0] })}</h1>
                <p className="text-[#6e6e73] text-sm leading-relaxed max-w-sm mx-auto">
                  {s.complete.text}
                </p>
              </div>
              <div className="bg-[#f5f5f7] rounded-2xl p-5 text-start space-y-3">
                <p className="text-xs font-semibold text-[#6e6e73] uppercase tracking-wider">{s.complete.includes}</p>
                {s.complete.items.map((item, i) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <span className="text-[#4F46E5] text-base mt-0.5 flex-shrink-0">{'◎✦◈'[i]}</span>
                    <div>
                      <p className="text-sm font-medium text-[#1d1d1f]">{item.label}</p>
                      <p className="text-xs text-[#6e6e73]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href={`/assessment/${id}/results`}
                className="inline-flex items-center gap-2 bg-[#4F46E5] text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-[#4338CA] transition-colors"
              >
                {s.complete.button}
                <svg className="w-4 h-4 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <p className="text-xs text-[#6e6e73]">
                {s.complete.saved}{' '}
                <Link href="/dashboard" className="text-[#4F46E5] hover:underline font-medium">{s.complete.dashboard}</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return <CompleteClient assessmentId={id} childName={child.name} locale={locale} t={t} />
}
