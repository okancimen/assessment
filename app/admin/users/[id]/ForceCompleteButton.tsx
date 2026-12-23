'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function ForceCompleteButton({ assessmentId }: { assessmentId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [confirming, setConfirming] = useState(false)

  async function handleForceComplete() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`/api/assessment/${assessmentId}/complete`, { method: 'POST' })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setError(data.error || 'Failed')
        setLoading(false)
        return
      }
      setDone(true)
      router.refresh()
    } catch {
      setError('Network error')
      setLoading(false)
    }
  }

  if (done) return <span className="text-[10px] text-emerald-600 font-semibold">Completed ✓</span>

  return (
    <div className="flex flex-col items-end gap-0.5">
      {confirming ? (
        <span className="flex items-center gap-2 text-[11px] font-semibold">
          <button onClick={handleForceComplete} disabled={loading} className="text-amber-700 hover:underline disabled:opacity-50">
            {loading ? 'Processing…' : 'Save results now'}
          </button>
          {!loading && <button onClick={() => setConfirming(false)} className="text-[#6e6e73] hover:underline">Cancel</button>}
        </span>
      ) : (
        <button onClick={() => setConfirming(true)} className="text-[11px] text-amber-700 font-semibold hover:underline">
          Force complete
        </button>
      )}
      {error && <span className="text-[11px] text-red-600">{error}</span>}
    </div>
  )
}
