'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Download } from 'lucide-react'
import { AdminMain, BUTTON, BUTTON_PLAIN, Card, FIELD, PageHeader, StatusBadge } from '@/components/admin/AdminUi'
import { adminFetch, errorText } from '@/lib/admin-client'
import { formatDate, formatDateTime } from '@/lib/admin-format'
import { NOTE_MAX, STAGES, STAGE_LABELS, type Stage } from '@/lib/admin-review'
import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'
import { INTERNSHIP_TRACKS, INTERNSHIP_TRACK_LABELS, type InternshipScores, type InternshipTrack } from '@/types'

interface CandidateDetail {
  kind: 'school' | 'university'
  name: string
  email: string | null
  age: number | null
  guardian: { name: string; email: string; confirmedAt: string | null } | null
  school: string
  yearGroup: string
  statement: string | null
  hasCv: boolean
  preferences: InternshipTrack[]
  assignedTrack: InternshipTrack | null
  cohortId: string | null
  cohorts: { id: string; name: string }[]
  isTest: boolean
  status: string
  appliedAt: string
  completedAt: string | null
  locale: AssessmentLocale
  review: { stage: Stage; note: string; updatedBy: string | null; updatedAt: string | null }
  scores: InternshipScores | null
  aiSummary: string | null
}

const LANGUAGES: Record<AssessmentLocale, string> = {
  en: 'English', tr: 'Turkish', fr: 'French', es: 'Spanish', ar: 'Arabic', ru: 'Russian', zh: 'Chinese',
}

const LABEL = 'text-xs font-semibold text-[#64748B]'

function ScoreBar({ label, value }: { label: string; value: number }) {
  const color = value >= 70 ? '#16A34A' : value >= 45 ? '#B45309' : '#DC2626'
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-[#475569]">{label}</span>
        <span className="font-bold tabular-nums" style={{ color }}>{value}</span>
      </div>
      <div className="h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${value}%`, backgroundColor: color }} />
      </div>
    </div>
  )
}

export default function AdminCandidateDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [data, setData] = useState<CandidateDetail | null>(null)
  const [loadError, setLoadError] = useState('')
  const [track, setTrack] = useState('')
  const [cohort, setCohort] = useState('')
  const [stage, setStage] = useState<Stage>('new')
  const [note, setNote] = useState('')
  const [confirmResend, setConfirmResend] = useState(false)
  const [busy, setBusy] = useState('')
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  useEffect(() => {
    adminFetch<CandidateDetail>(`/api/admin/internship/${id}/detail`)
      .then((d) => {
        setData(d)
        setTrack(d.assignedTrack ?? '')
        setCohort(d.cohortId ?? '')
        setStage(d.review.stage)
        setNote(d.review.note)
      })
      .catch((err) => setLoadError(errorText(err)))
  }, [id])

  /** Runs one action and reports how it went. */
  async function run(name: string, done: string, action: () => Promise<unknown>) {
    setBusy(name)
    setMessage(null)
    try {
      await action()
      setMessage(done ? { text: done, error: false } : null)
    } catch (err) {
      setMessage({ text: errorText(err), error: true })
    } finally {
      setBusy('')
    }
  }

  const post = (path: string, body?: unknown) => adminFetch(`/api/admin/internship/${id}/${path}`, 'POST', body ?? {})

  if (!data) {
    return (
      <AdminMain>
        <Link href="/admin/internship" className="text-sm text-[#4F46E5] hover:underline">← All candidates</Link>
        <p role={loadError ? 'alert' : undefined} className={`text-sm ${loadError ? 'text-red-600' : 'text-[#64748B]'}`}>{loadError || 'Loading…'}</p>
      </AdminMain>
    )
  }

  const { scores, review } = data
  const parentNeeded = data.guardian ? !data.guardian.confirmedAt : data.age !== null && data.age < 18
  const reviewChanged = stage !== review.stage || note.trim() !== review.note

  return (
    <AdminMain>
      <Link href="/admin/internship" className="text-sm text-[#4F46E5] hover:underline">← All candidates</Link>
      <PageHeader title={data.name} subtitle={`${data.school} · ${data.yearGroup}`}>
        <div className="flex items-center gap-2">
          {data.isTest && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">Test record</span>}
          <StatusBadge status={data.status} />
        </div>
      </PageHeader>

      {message && (
        <p role={message.error ? 'alert' : 'status'} className={`text-sm rounded-lg px-4 py-3 ${message.error ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-800'}`}>
          {message.text}
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <div className="lg:col-span-2 space-y-5">
          <Card title="Application">
            <div className="space-y-5">
              <p className="text-sm text-[#475569]">
                Applied {formatDate(data.appliedAt)}{data.completedAt && ` · finished the test ${formatDate(data.completedAt)}`} · test in {LANGUAGES[data.locale]}
              </p>
              {data.email && <p className="text-sm"><a href={`mailto:${data.email}`} className="text-[#4F46E5] hover:underline break-all">{data.email}</a></p>}
              {(data.guardian || (data.age !== null && data.age < 18)) && (
                <div>
                  <p className={LABEL}>Parent or guardian{data.age !== null && ` (student is ${data.age})`}</p>
                  {data.guardian ? (
                    <p className="mt-2 text-sm text-[#0F172A]">
                      {data.guardian.name} · <a href={`mailto:${data.guardian.email}`} className="text-[#4F46E5] hover:underline break-all">{data.guardian.email}</a>
                      <span className={`block mt-1 font-medium ${data.guardian.confirmedAt ? 'text-emerald-700' : 'text-amber-700'}`}>
                        {data.guardian.confirmedAt
                          ? `Agreed on ${new Date(data.guardian.confirmedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`
                          : 'Has not agreed yet'}
                      </span>
                      {!data.guardian.confirmedAt && (confirmResend ? (
                        <span className="flex flex-wrap gap-2 mt-2">
                          <button
                            disabled={busy === 'resend'}
                            onClick={() => run('resend', 'The parent email was sent again.', async () => { await post('resend-guardian'); setConfirmResend(false) })}
                            className={BUTTON}
                          >
                            {busy === 'resend' ? 'Sending…' : 'Send email to parent'}
                          </button>
                          <button onClick={() => setConfirmResend(false)} className={BUTTON_PLAIN}>Cancel</button>
                        </span>
                      ) : <button onClick={() => setConfirmResend(true)} className={`${BUTTON_PLAIN} mt-2`}>Send the email again</button>)}
                    </p>
                  ) : <p className="mt-2 text-sm font-medium text-amber-700">No record. Get a parent&apos;s agreement before offering a place.</p>}
                </div>
              )}
              <div>
                <p className={LABEL}>{data.kind === 'university' ? 'Track' : 'Track preferences'}</p>
                <ol className="flex flex-wrap gap-2 mt-2">
                  {data.preferences.map((t, i) => (
                    <li key={t} className="px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#4338CA] text-xs font-medium">
                      {data.preferences.length > 1 && `${i + 1}. `}{INTERNSHIP_TRACK_LABELS[t] ?? t}
                    </li>
                  ))}
                </ol>
              </div>
              {data.statement && (
                <div>
                  <p className={LABEL}>Personal statement</p>
                  <p className="mt-2 text-sm text-[#0F172A] leading-relaxed whitespace-pre-line break-words max-w-[70ch]">{data.statement}</p>
                </div>
              )}
              {data.hasCv ? (
                <button
                  disabled={busy === 'cv'}
                  onClick={() => run('cv', '', async () => {
                    const { url } = await adminFetch<{ url: string }>(`/api/admin/internship/cv/${id}`)
                    window.location.assign(url)
                  })}
                  className={`${BUTTON_PLAIN} inline-flex items-center gap-2`}
                >
                  <Download size={15} /> {busy === 'cv' ? 'Preparing…' : 'Download CV'}
                </button>
              ) : <p className="text-sm text-[#64748B]">No CV uploaded.</p>}
            </div>
          </Card>

          {scores && (
            <Card title="Assessment scores" subtitle={scores.tier}>
              <div className="space-y-4">
                <ScoreBar label="Overall" value={scores.overall} />
                <ScoreBar label="General aptitude (30%)" value={scores.aptitude} />
                <ScoreBar label="Domain knowledge (35%)" value={scores.domain} />
                <ScoreBar label="Workplace skills (35%)" value={scores.soft_skills} />
                <div className="pt-2">
                  <p className={`${LABEL} mb-3`}>Interest in each track</p>
                  <div className="space-y-2">
                    {INTERNSHIP_TRACKS.map((t) => (
                      <div key={t} className="flex items-center gap-3 text-xs text-[#475569]">
                        <span className="w-28 flex-shrink-0">{INTERNSHIP_TRACK_LABELS[t]}</span>
                        <div className="flex-1 h-1.5 bg-[#F1F5F9] rounded-full overflow-hidden">
                          <div className="h-full bg-[#4F46E5] rounded-full" style={{ width: `${scores.track_fit?.[t] ?? 0}%` }} />
                        </div>
                        <span className="w-9 text-right tabular-nums">{scores.track_fit?.[t] ?? 0}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          )}

          {data.aiSummary && <Card title="AI summary"><p className="text-sm text-[#334155] leading-relaxed max-w-[70ch]">{data.aiSummary}</p></Card>}
        </div>

        <Card title="Manage">
          <div className="space-y-5">
            <form
              className="space-y-3 pb-5 border-b border-[#E2E6EF]"
              onSubmit={(e) => {
                e.preventDefault()
                const saved = { stage, note: note.trim() }
                void run('review', 'Decision and note saved.', async () => {
                  await post('review', saved)
                  setData((d) => d && { ...d, review: { ...saved, updatedBy: null, updatedAt: null } })
                })
              }}
            >
              <div>
                <label htmlFor="stage" className={LABEL}>Decision</label>
                <select id="stage" value={stage} onChange={(e) => setStage(e.target.value as Stage)} className={`${FIELD} w-full mt-1.5`}>
                  {STAGES.map((s) => <option key={s} value={s}>{STAGE_LABELS[s]}</option>)}
                </select>
                {parentNeeded && (stage === 'offered' || stage === 'confirmed') && (
                  <p className="mt-1.5 text-xs font-medium text-amber-700">A parent has not agreed yet.</p>
                )}
              </div>
              <div>
                <label htmlFor="note" className={LABEL}>Private note</label>
                <textarea id="note" rows={4} maxLength={NOTE_MAX} value={note} onChange={(e) => setNote(e.target.value)} className={`${FIELD} w-full mt-1.5`} />
              </div>
              <button disabled={busy === 'review' || !reviewChanged} className={BUTTON}>{busy === 'review' ? 'Saving…' : 'Save'}</button>
              <p className="text-xs text-[#64748B]">
                Only admins see this. No email is sent to the student.
                {review.updatedAt && <span className="block mt-0.5">Last saved {formatDateTime(review.updatedAt)}{review.updatedBy && ` by ${review.updatedBy}`}</span>}
              </p>
            </form>
            {data.kind === 'school' && (
              <div>
                <label htmlFor="track" className={LABEL}>Track</label>
                <div className="flex gap-2 mt-1.5">
                  <select id="track" value={track} onChange={(e) => setTrack(e.target.value)} className={`${FIELD} flex-1 min-w-0`}>
                    <option value="">Student&apos;s first choice</option>
                    {INTERNSHIP_TRACKS.map((t) => <option key={t} value={t}>{INTERNSHIP_TRACK_LABELS[t]}</option>)}
                  </select>
                  <button disabled={busy === 'track'} onClick={() => run('track', 'Track saved.', () => post('assign-track', { track: track || null }))} className={BUTTON}>Save</button>
                </div>
              </div>
            )}
            <div>
              <label htmlFor="cohort" className={LABEL}>Cohort</label>
              <div className="flex gap-2 mt-1.5">
                <select id="cohort" value={cohort} onChange={(e) => setCohort(e.target.value)} className={`${FIELD} flex-1 min-w-0`}>
                  <option value="">No cohort</option>
                  {data.cohorts.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <button disabled={busy === 'cohort'} onClick={() => run('cohort', 'Cohort saved.', () => post('assign-cohort', { cohort_id: cohort || null }))} className={BUTTON}>Save</button>
              </div>
            </div>

            <label className="flex items-start gap-2 text-sm text-[#0F172A]">
              <input
                type="checkbox"
                className="mt-1"
                checked={data.isTest}
                disabled={busy === 'test'}
                onChange={(e) => {
                  const isTest = e.target.checked
                  void run('test', isTest ? 'Marked as a test record.' : 'No longer a test record.', async () => {
                    await post('test-flag', { is_test: isTest })
                    setData({ ...data, isTest })
                  })
                }}
              />
              <span>Test record<span className="block text-xs text-[#64748B]">Hides it from the list and the figures.</span></span>
            </label>

            {data.status === 'completed' && (
              <Link href={`/assessment/${id}/results`} className="block text-sm font-medium text-[#4F46E5] hover:underline">See the student&apos;s report →</Link>
            )}

            <div className="pt-4 border-t border-[#E2E6EF]">
              <p className="text-sm font-medium text-[#0F172A]">Reset for a retake</p>
              <p className="text-xs text-[#64748B] mt-0.5 mb-3">Deletes the answers and results for good, so the student can start again.</p>
              {confirmReset ? (
                <div className="flex gap-2">
                  <button
                    disabled={busy === 'retake'}
                    onClick={() => run('retake', 'Reset. The student can start again.', async () => {
                      await post('unlock-retake')
                      setData({ ...data, status: 'pending', scores: null, aiSummary: null })
                      setConfirmReset(false)
                    })}
                    className="px-4 py-2 rounded-lg text-sm font-semibold bg-red-600 text-white hover:bg-red-700 disabled:opacity-60"
                  >
                    {busy === 'retake' ? 'Resetting…' : 'Delete and reset'}
                  </button>
                  <button onClick={() => setConfirmReset(false)} className={BUTTON_PLAIN}>Cancel</button>
                </div>
              ) : (
                <button onClick={() => setConfirmReset(true)} className="px-4 py-2 rounded-lg text-sm font-semibold border border-red-200 text-red-700 bg-white hover:bg-red-50">Reset assessment</button>
              )}
            </div>
          </div>
        </Card>
      </div>
    </AdminMain>
  )
}
