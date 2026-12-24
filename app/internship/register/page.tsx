import SchoolRegisterForm from '@/components/internship/SchoolRegisterForm'
import { FORMS } from '@/lib/internship-i18n/forms'

// The other languages are in app/ai/[locale]/register
export default function InternshipRegisterPage() {
  return <SchoolRegisterForm locale="en" t={FORMS.en} applyPath="/internship/apply" />
}
