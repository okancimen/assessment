import FellowshipPageTemplate, { fellowshipMetadata } from '@/app/ai/_lib/FellowshipPageTemplate'

export const metadata = fellowshipMetadata('zh')

export default function WorkExperienceZHPage() {
  return <FellowshipPageTemplate locale="zh" />
}
