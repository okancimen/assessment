import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'Global Kariyer Programına Başvur — Eduentry.ai' },
  description: 'Üniversite öğrencileri için program başvurusu. Ücretsiz 20 dakikalık testle başla. Program ücretlidir: 3 ay için toplam 4.500 ABD doları.',
  alternates: { canonical: 'https://eduentry.ai/tr/work-experience/apply' },
}

export default function WorkExperienceApplyLayoutTR({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
