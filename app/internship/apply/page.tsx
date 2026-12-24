import SchoolApplyForm from '@/components/internship/SchoolApplyForm'
import { FORMS } from '@/lib/internship-i18n/forms'

// The other languages are in app/ai/[locale]/apply
export default function InternshipApplyPage() {
  return <SchoolApplyForm locale="en" t={FORMS.en} registerPath="/internship/register" />
}
