import FellowshipApplyForm from '@/components/internship/FellowshipApplyForm'
import { fellowshipApplyMetadata, prefixedLocale } from '@/app/ai/_lib/form-pages'
import { fellowshipPath, schoolApplyPath } from '@/app/ai/_lib/paths'
import { FORMS } from '@/lib/internship-i18n/forms'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  return fellowshipApplyMetadata(prefixedLocale((await params).locale))
}

export default async function Page({ params }: Props) {
  const locale = prefixedLocale((await params).locale)
  return <FellowshipApplyForm locale={locale} t={FORMS[locale]} fellowshipPath={fellowshipPath(locale)} schoolPath={schoolApplyPath(locale)} />
}
