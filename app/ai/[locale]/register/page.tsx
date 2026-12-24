import type { Metadata } from 'next'
import SchoolRegisterForm from '@/components/internship/SchoolRegisterForm'
import { prefixedLocale } from '@/app/ai/_lib/form-pages'
import { schoolApplyPath } from '@/app/ai/_lib/paths'
import { FORMS } from '@/lib/internship-i18n/forms'

interface Props { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = FORMS[prefixedLocale((await params).locale)]
  return { title: { absolute: `${t.register.title.join(' ')} | Eduentry.ai` }, robots: { index: false, follow: false } }
}

export default async function Page({ params }: Props) {
  const locale = prefixedLocale((await params).locale)
  return <SchoolRegisterForm locale={locale} t={FORMS[locale]} applyPath={schoolApplyPath(locale)} />
}
