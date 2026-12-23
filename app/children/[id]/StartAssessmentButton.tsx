'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import { trackEvent } from '@/lib/analytics'
import { getDashboardI18n } from '@/lib/dashboard-i18n'

export default function StartAssessmentButton({
  childId,
  size = 'md',
  className,
  locale,
}: {
  childId: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
  locale?: string
}) {
  const router = useRouter()
  const t = getDashboardI18n(locale)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleStart() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/assessments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ child_id: childId, locale }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setError(data.error || t.startAssessmentError)
        setLoading(false)
        return
      }

      const assessment = await res.json()
      trackEvent('assessment_start', { child_id: childId, assessment_id: assessment.id })
      router.push(`/assessment/${assessment.id}/start`)
    } catch {
      setError(t.startAssessmentNetworkError)
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <Button onClick={handleStart} loading={loading} size={size} className={`bg-[#4F46E5] hover:bg-[#4338CA] text-white ${className ?? ''}`}>
        {t.startAssessmentBtn}
      </Button>
      {error && (
        <p className="text-xs text-red-600 text-center">{error}</p>
      )}
    </div>
  )
}
