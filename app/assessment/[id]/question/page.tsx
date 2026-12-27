import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { redirect, notFound } from 'next/navigation'
import AssessmentClient from './AssessmentClient'
import InternshipClient from './InternshipClient'
import { INTERNSHIP_STRINGS } from '@/lib/internship-i18n/test'
import { getAssessmentStrings } from '@/lib/assessment-i18n'
import { toAssessmentLocale } from '@/lib/assessment-i18n/locales'
import { loginHref } from '@/lib/login-redirect'

export default async function QuestionPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ token?: string }>
}) {
  const { id } = await params
  const { token: urlToken } = await searchParams
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const db = createAdminClient()
  const { data: assessment } = await db
    .from('assessments')
    .select('*, children(parent_id, student_user_id)')
    .eq('id', id)
    .single()

  if (!assessment) notFound()

  const locale = toAssessmentLocale(assessment.locale)
  const { data: session } = await db
    .from('assessment_sessions').select('subject_index, question_index').eq('assessment_id', id).maybeSingle()
  const test = {
    locale,
    t: getAssessmentStrings(locale),
    resuming: !!session && (session.subject_index > 0 || session.question_index > 0),
  }

  const isGuest = !assessment.child_id && !!assessment.guest_token
  const isInternship = assessment.assessment_type === 'internship' || assessment.assessment_type === 'internship_university'

  if (isGuest) {
    // No server-side token check — guest auth is validated per-request in API routes
    // via X-Guest-Token header read from localStorage by AssessmentClient
    if (assessment.status === 'completed') redirect(`/assessment/${id}/results`)
    if (isInternship) return <InternshipClient assessmentId={id} t={test.t} s={INTERNSHIP_STRINGS[locale]} />
    return <AssessmentClient assessmentId={id} urlGuestToken={urlToken} {...test} />
  }

  if (!user) redirect(await loginHref(locale, `/assessment/${id}/question`))

  const child = assessment.children as unknown as { parent_id: string; student_user_id: string | null }
  const authorized = isInternship
    ? child.parent_id === user.id || child.student_user_id === user.id
    : child.parent_id === user.id
  if (!authorized) redirect('/dashboard')

  if (assessment.status === 'completed') redirect(`/assessment/${id}/results`)

  if (isInternship) return <InternshipClient assessmentId={id} t={test.t} s={INTERNSHIP_STRINGS[locale]} />
  return <AssessmentClient assessmentId={id} loggedIn {...test} />
}
