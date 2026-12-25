'use client'

import { useCallback, useEffect, useState } from 'react'
import { AdminMain, BUTTON, BUTTON_PLAIN, Card, FIELD, PageHeader, TD, TH } from '@/components/admin/AdminUi'
import { adminFetch, errorText } from '@/lib/admin-client'
import { formatDate } from '@/lib/admin-format'

interface Cohort {
  id: string
  name: string
  start_date: string
  description: string | null
  candidate_count: number
}

interface CohortList { cohorts: Cohort[]; missing: { name: string; start_date: string }[] }

const EMPTY = { name: '', start_date: '', description: '' }

function CohortForm({ initial = EMPTY, submitLabel, onSubmit, onCancel }: {
  initial?: typeof EMPTY
  submitLabel: string
  onSubmit: (values: typeof EMPTY) => Promise<void>
  onCancel?: () => void
}) {
  const [values, setValues] = useState(initial)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement>) => setValues({ ...values, [key]: e.target.value })

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await onSubmit(values)
      setValues(initial)
    } catch (err) {
      setError(errorText(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1.5fr] gap-3">
        <label className="text-xs font-medium text-[#475569]">Name
          <input required value={values.name} onChange={set('name')} placeholder="Summer 2027" className={`${FIELD} block w-full mt-1`} />
        </label>
        <label className="text-xs font-medium text-[#475569]">Start date
          <input required type="date" value={values.start_date} onChange={set('start_date')} className={`${FIELD} block w-full mt-1`} />
        </label>
        <label className="text-xs font-medium text-[#475569]">Description (optional)
          <input value={values.description} onChange={set('description')} placeholder="3 months, tech track only" className={`${FIELD} block w-full mt-1`} />
        </label>
      </div>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <div className="flex gap-2">
        <button disabled={busy} className={BUTTON}>{busy ? 'Saving…' : submitLabel}</button>
        {onCancel && <button type="button" onClick={onCancel} className={BUTTON_PLAIN}>Cancel</button>}
      </div>
    </form>
  )
}

export default function AdminCohortsPage() {
  const [cohorts, setCohorts] = useState<Cohort[] | null>(null)
  const [missing, setMissing] = useState<CohortList['missing']>([])
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState<string | null>(null)
  const [confirming, setConfirming] = useState<string | null>(null)

  const load = useCallback(() => adminFetch<CohortList>('/api/admin/cohorts')
    .then((d) => { setCohorts(d.cohorts); setMissing(d.missing); setError('') })
    .catch((err) => setError(errorText(err))), [])

  useEffect(() => { void load() }, [load])

  async function addMissing() {
    setAdding(true)
    let problem = ''
    try {
      for (const c of missing) await adminFetch('/api/admin/cohorts', 'POST', c)
    } catch (err) {
      problem = errorText(err)
    }
    await load() // also shows the ones that were added before a problem
    if (problem) setError(problem)
    setAdding(false)
  }

  async function remove(id: string) {
    try {
      await adminFetch(`/api/admin/cohorts/${id}`, 'DELETE')
      await load()
    } catch (err) {
      setError(errorText(err))
    } finally {
      setConfirming(null)
    }
  }

  return (
    <AdminMain>
      <PageHeader title="Cohorts" subtitle="Groups that internship candidates can be placed in" />

      <Card title="New cohort">
        <CohortForm submitLabel="Create cohort" onSubmit={async (v) => { await adminFetch('/api/admin/cohorts', 'POST', v); await load() }} />
      </Card>

      {missing.length > 0 && (
        <Card title="On the fellowship page, but not in this list" action={<button disabled={adding} onClick={addMissing} className={BUTTON}>{adding ? 'Adding…' : `Add ${missing.length === 1 ? 'it' : `all ${missing.length}`}`}</button>}>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#475569]">
            {missing.map((c) => <li key={c.start_date}><span className="font-medium text-[#0F172A]">{c.name}</span> · {formatDate(c.start_date)}</li>)}
          </ul>
        </Card>
      )}

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

      <Card title="All cohorts" padded={false}>
        {cohorts === null ? (
          <p className="p-8 text-center text-sm text-[#64748B]">{error ? 'Cohorts could not be loaded.' : 'Loading…'}</p>
        ) : cohorts.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#64748B]">No cohorts yet. Create the first one above.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E6EF]">
                  {['Name', 'Start date', 'Description', 'Candidates'].map((h) => <th key={h} className={TH}>{h}</th>)}
                  <th className={TH}><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {cohorts.map((c) => editing === c.id ? (
                  <tr key={c.id} className="border-b border-[#E2E6EF] last:border-0 bg-[#F8FAFC]">
                    <td colSpan={5} className="p-4 sm:p-5">
                      <CohortForm
                        initial={{ name: c.name, start_date: c.start_date, description: c.description ?? '' }}
                        submitLabel="Save changes"
                        onCancel={() => setEditing(null)}
                        onSubmit={async (v) => { await adminFetch(`/api/admin/cohorts/${c.id}`, 'PATCH', v); await load(); setEditing(null) }}
                      />
                    </td>
                  </tr>
                ) : (
                  <tr key={c.id} className="border-b border-[#E2E6EF] last:border-0">
                    <td className={`${TD} font-medium !text-[#0F172A]`}>{c.name}</td>
                    <td className={`${TD} whitespace-nowrap`}>{formatDate(c.start_date)}</td>
                    <td className={TD}>{c.description ?? '—'}</td>
                    <td className={`${TD} tabular-nums`}>{c.candidate_count}</td>
                    <td className={`${TD} whitespace-nowrap text-right space-x-3 font-semibold`}>
                      {confirming === c.id ? (
                        <>
                          <button onClick={() => remove(c.id)} className="text-red-600 hover:underline">Delete {c.name}</button>
                          <button onClick={() => setConfirming(null)} className="hover:underline">Cancel</button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => setEditing(c.id)} className="text-[#4F46E5] hover:underline">Edit</button>
                          <button
                            onClick={() => setConfirming(c.id)}
                            disabled={c.candidate_count > 0}
                            title={c.candidate_count > 0 ? 'Move its candidates to another cohort first' : undefined}
                            className="text-red-600 hover:underline disabled:text-[#94A3B8] disabled:no-underline"
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </AdminMain>
  )
}
