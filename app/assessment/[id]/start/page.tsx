import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import { SUBJECTS } from '@/types'
import { getAssessmentStrings } from '@/lib/assessment-i18n'
import { fmt } from '@/lib/assessment-i18n/format'
import { assessmentPaths, toAssessmentLocale } from '@/lib/assessment-i18n/locales'
import { RichText } from '@/components/assessment/TestText'
import StartActions from './StartActions'
import { getAge } from '@/lib/utils'
import { loginHref } from '@/lib/login-redirect'
import { createAdminClient } from '@/lib/supabase/admin'

const subjectIcons: Record<string, string> = {
  english: '📚',
  mathematics: '🔢',
  verbal_reasoning: '💬',
  nonverbal_reasoning: '🔷',
}

export default async function AssessmentStartPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    const { data } = await createAdminClient().from('assessments').select('*').eq('id', id).maybeSingle()
    redirect(await loginHref(data?.locale, `/assessment/${id}/start`))
  }

  const { data: assessment } = await supabase
    .from('assessments')
    .select('*, children(*)')
    .eq('id', id)
    .single()

  if (!assessment) notFound()

  const child = assessment.children as { name: string; date_of_birth: string; parent_id: string }
  if (child.parent_id !== user.id) redirect('/dashboard')

  if (assessment.status === 'completed') redirect(`/assessment/${id}/results`)
  if (assessment.status === 'in_progress') redirect(`/assessment/${id}/question`)

  const locale = toAssessmentLocale(assessment.locale)
  const t = getAssessmentStrings(locale)

  return (
    <div lang={t.lang} dir={t.dir} className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-3xl border border-[#d2d2d7] shadow-sm p-8 space-y-8">
          {/* Header */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-[#eef2ff] flex items-center justify-center text-[#4F46E5] font-bold text-2xl mx-auto mb-4">
              {child.name[0].toUpperCase()}
            </div>
            <h1 className="text-2xl font-bold text-[#1d1d1f] mb-2 tracking-tight">
              {fmt(t.intro.title, { name: child.name })}
            </h1>
            <p className="text-sm text-[#6e6e73]">
              {fmt(t.intro.subtitle, { age: getAge(child.date_of_birth) })}
            </p>
          </div>

          {/* What to expect */}
          <div className="bg-[#eef2ff] rounded-2xl p-5 space-y-3">
            <h2 className="font-semibold text-[#1d1d1f] text-sm">{t.intro.how}</h2>
            <ul className="space-y-2 text-sm text-[#4338CA]">
              {t.intro.howBullets.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <span className="mt-0.5 text-[#4F46E5]">✓</span>
                  <span><RichText text={line} /></span>
                </li>
              ))}
            </ul>
          </div>

          {/* Subjects */}
          <div>
            <h2 className="font-semibold text-[#1d1d1f] mb-3 text-sm">{t.intro.subjects}</h2>
            <div className="grid grid-cols-2 gap-3">
              {SUBJECTS.map((subject, i) => (
                <div key={subject} className="flex items-start gap-3 p-4 rounded-2xl bg-[#f5f5f7] border border-[#d2d2d7]">
                  <span className="text-xl">{subjectIcons[subject]}</span>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold text-[#6e6e73]">{i + 1}</span>
                      <span className="text-sm font-semibold text-[#1d1d1f]">{t.subjects[subject]}</span>
                    </div>
                    <p className="text-xs text-[#6e6e73] mt-0.5">{t.subjectDescriptions[subject]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <StartActions assessmentId={id} dashboardPath={assessmentPaths(locale).dashboard} backLabel={t.backToDashboard} startLabel={t.intro.start} />
        </div>
      </div>
    </div>
  )
}
