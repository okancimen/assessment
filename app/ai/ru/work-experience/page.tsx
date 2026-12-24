import FellowshipPageTemplate, { fellowshipMetadata } from '@/app/ai/_lib/FellowshipPageTemplate'

export const metadata = fellowshipMetadata('ru')

export default function WorkExperienceRUPage() {
  return <FellowshipPageTemplate locale="ru" />
}
