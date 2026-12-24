import FellowshipPageTemplate, { fellowshipMetadata } from '@/app/ai/_lib/FellowshipPageTemplate'

export const metadata = fellowshipMetadata('ar')

export default function WorkExperienceARPage() {
  return <FellowshipPageTemplate locale="ar" />
}
