import { createAdminClient } from '@/lib/supabase/admin'
import { isUuid } from '@/lib/admin-api'
import { toAssessmentLocale } from '@/lib/assessment-i18n/locales'
import { INTERNSHIP_STRINGS } from '@/lib/internship-i18n/test'
import ResultsClient from './ResultsClient'

/** Only the language is read here. The results API decides who may see the report. */
export default async function AssessmentResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { data } = isUuid(id)
    ? await createAdminClient().from('assessments').select('*').eq('id', id).maybeSingle()
    : { data: null }
  return <ResultsClient id={id} s={INTERNSHIP_STRINGS[toAssessmentLocale(data?.locale)]} />
}
