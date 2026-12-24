import type { Metadata } from 'next'
import SchoolApplyForm from '@/components/internship/SchoolApplyForm'
import { prefixedLocale } from '@/app/ai/_lib/form-pages'
import { schoolRegisterPath } from '@/app/ai/_lib/paths'
import { FORMS } from '@/lib/internship-i18n/forms'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = FORMS[prefixedLocale((await params).locale)]
  return { title: { absolute: `${t.school.title.join(' ')} | Eduentry.ai` }, robots: { index: false, follow: false } }
}

export default async function Page({ params }: Props) {
  const locale = prefixedLocale((await params).locale)
  return <SchoolApplyForm locale={locale} t={FORMS[locale]} registerPath={schoolRegisterPath(locale)} />
}
