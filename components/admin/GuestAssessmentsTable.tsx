'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Mail, Trash2 } from 'lucide-react'
import { ProgressBar, StatusBadge, TD, TH, TypeBadge } from '@/components/admin/AdminUi'
import { adminFetch, errorText } from '@/lib/admin-client'
import { formatDate } from '@/lib/admin-format'

export interface GuestAssessment {
  id: string
  guest_name: string | null
  guest_age: number | null
  guest_country: string | null
  guest_city: string | null
  guest_email: string | null
  reminder_sent_at: string | null
  assessment_type: string
  status: string
  claimed: boolean
  progress: number
  created_at: string
}

function resultsHref(a: GuestAssessment) {
  if (a.assessment_type !== 'personality') return `/results/${a.id}`
  return a.claimed ? `/strengths/${a.id}/results` : `/personality-assessment/results/${a.id}`
}

export default function GuestAssessmentsTable({ assessments }: { assessments: GuestAssessment[] }) {
  const router = useRouter()
  const [confirmId, setConfirmId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [error, setError] = useState('')

  async function handleDelete(a: GuestAssessment) {
    setDeletingId(a.id)
    setError('')
    try {
      await adminFetch('/api/admin/assessments', 'DELETE', { assessmentId: a.id, type: a.assessment_type })
      router.refresh()
    } catch (err) {
      setError(errorText(err))
    } finally {
      setDeletingId(null)
      setConfirmId(null)
    }
  }

  if (assessments.length === 0) {
    return <p className="px-6 py-10 text-sm text-center text-[#64748B]">No guests match.</p>
  }

  return (
    <div className="overflow-x-auto">
      {error && <p role="alert" className="px-5 py-3 text-sm text-red-600 border-b border-[#E2E6EF]">{error}</p>}
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#E2E6EF]">
            {['Name', 'Age', 'Location', 'Email', 'Type', 'Answered', 'Status', 'Started'].map((h) => <th key={h} className={TH}>{h}</th>)}
            <th className={TH}><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {assessments.map((a) => (
            <tr key={a.id} className="border-b border-[#E2E6EF] last:border-0">
              <td className={`${TD} font-medium !text-[#0F172A]`}>{a.guest_name ?? '—'}</td>
              <td className={TD}>{a.guest_age ?? '—'}</td>
              <td className={TD}>{[a.guest_city, a.guest_country].filter(Boolean).join(', ') || '—'}</td>
              <td className={TD}>
                {a.guest_email ?? '—'}
                {a.reminder_sent_at && (
                  <span className="mt-1 flex items-center gap-1 text-[11px] text-amber-700 whitespace-nowrap"><Mail size={11} /> Emailed {formatDate(a.reminder_sent_at, { day: 'numeric', month: 'short' })}</span>
                )}
              </td>
              <td className={TD}><TypeBadge type={a.assessment_type} /></td>
              <td className={TD}><ProgressBar pct={a.progress} status={a.status} /></td>
              <td className={TD}>
                <StatusBadge status={a.status} />
                {a.claimed && <span className="block mt-1 text-[11px] text-emerald-700 whitespace-nowrap">Now has account</span>}
              </td>
              <td className={`${TD} whitespace-nowrap`}>{formatDate(a.created_at)}</td>
              <td className={`${TD} whitespace-nowrap`}>
                <div className="flex items-center justify-end gap-3">
                  {a.status === 'completed' && <Link href={resultsHref(a)} className="font-semibold text-[#4F46E5] hover:underline">View</Link>}
                  {!a.claimed && (confirmId === a.id ? (
                    <>
                      <button onClick={() => handleDelete(a)} disabled={deletingId === a.id} className="font-semibold text-white bg-red-600 hover:bg-red-700 px-2.5 py-1 rounded-full disabled:opacity-50">
                        {deletingId === a.id ? 'Deleting…' : 'Delete'}
                      </button>
                      <button onClick={() => setConfirmId(null)} className="font-semibold px-2.5 py-1 rounded-full border border-[#CBD5E1]">Cancel</button>
                    </>
                  ) : (
                    <button onClick={() => setConfirmId(a.id)} aria-label={`Delete assessment by ${a.guest_name ?? 'guest'}`} title="Delete assessment" className="p-1.5 rounded text-[#94A3B8] hover:text-red-600">
                      <Trash2 size={14} />
                    </button>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
