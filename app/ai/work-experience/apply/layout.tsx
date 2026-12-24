import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'Apply for the Global Career Fellowship — Eduentry.ai' },
  description: 'Fellowship application for university students. Start with a free 20-minute test. The fellowship itself is fee-paying: US$4,500 for 3 months.',
  alternates: { canonical: 'https://eduentry.ai/work-experience/apply' },
}

export default function WorkExperienceApplyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
