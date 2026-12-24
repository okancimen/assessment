import FellowshipPageTemplate, { fellowshipMetadata } from '@/app/ai/_lib/FellowshipPageTemplate'

export const metadata = fellowshipMetadata('fr')

export default function WorkExperienceFRPage() {
  return <FellowshipPageTemplate locale="fr" />
}
