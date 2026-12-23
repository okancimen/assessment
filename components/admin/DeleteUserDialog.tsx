'use client'

import { useEffect, useRef, useState } from 'react'
import { adminFetch, errorText } from '@/lib/admin-client'
import { BUTTON_PLAIN, FIELD } from '@/components/admin/AdminUi'

interface Props {
  user: { id: string; email: string; full_name: string | null; children: number }
  onClose: () => void
  onDeleted: (warning: string | null) => void
}

export default function DeleteUserDialog({ user, onClose, onDeleted }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [typed, setTyped] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const matches = typed.trim().toLowerCase() === user.email.toLowerCase()

  useEffect(() => { ref.current?.showModal() }, [])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const { warning } = await adminFetch<{ warning: string | null }>('/api/admin/users', 'DELETE', { userId: user.id, confirmEmail: typed })
      onDeleted(warning)
    } catch (err) {
      setError(errorText(err))
      setBusy(false)
    }
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onCancel={(e) => { if (busy) e.preventDefault() }}
      aria-labelledby="delete-user-title"
      className="m-auto w-[min(92vw,440px)] rounded-xl p-6 backdrop:bg-black/40"
    >
      <form onSubmit={submit} className="space-y-4">
        <h2 id="delete-user-title" className="text-base font-semibold text-[#0F172A]">Delete {user.full_name || user.email}?</h2>
        <p className="text-sm text-[#475569]">
          This permanently deletes the account
          {user.children > 0 && <>, <strong>{user.children} {user.children === 1 ? 'child' : 'children'}</strong></>}
          , and all their assessments, results and CVs. It cannot be undone.
        </p>
        <label className="block text-sm text-[#0F172A]">
          Type <strong className="break-all">{user.email}</strong> to confirm
          <input autoFocus autoComplete="off" value={typed} onChange={(e) => setTyped(e.target.value)} className={`${FIELD} w-full mt-1.5`} />
        </label>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" disabled={busy} onClick={() => ref.current?.close()} className={BUTTON_PLAIN}>Cancel</button>
          <button disabled={!matches || busy} className="px-4 py-2 rounded-lg text-sm font-semibold bg-red-600 text-white hover:bg-red-700 disabled:opacity-50">
            {busy ? 'Deleting…' : 'Delete account'}
          </button>
        </div>
      </form>
    </dialog>
  )
}
