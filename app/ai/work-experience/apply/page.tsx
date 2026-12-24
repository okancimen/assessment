import FellowshipApplyForm from '@/components/internship/FellowshipApplyForm'
import { fellowshipApplyMetadata } from '@/app/ai/_lib/form-pages'
import { FORMS } from '@/lib/internship-i18n/forms'

export const metadata = fellowshipApplyMetadata('en')

// The other languages are in app/ai/[locale]/work-experience/apply
export default function WorkExperienceApplyPage() {
  return <FellowshipApplyForm locale="en" t={FORMS.en} fellowshipPath="/work-experience" schoolPath="/apply" />
}
