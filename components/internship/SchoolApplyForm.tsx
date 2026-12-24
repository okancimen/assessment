'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { trackEvent } from '@/lib/analytics'
import { INTERNSHIP_TRACKS, InternshipTrack } from '@/types'
import { ageFromDob, checkGuardian, MIN_AGE } from '@/lib/guardian'
import { SCHOOL_YEARS, statementLength, type FormStrings } from '@/lib/internship-i18n/forms'
import { fmt } from '@/lib/assessment-i18n/format'
import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'
import GuardianFields, { guardianErrorText } from './GuardianFields'

interface Props { locale: AssessmentLocale; t: FormStrings; registerPath: string }

const TRACK_ICONS: Record<string, string> = {
  tech: '⬡',
  business: '◈',
  data_analytics: '◉',
  digital_marketing: '◇',
}

export default function SchoolApplyForm({ locale, t, registerPath }: Props) {
  const s = t.school
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [fullName, setFullName] = useState('')
  const [dob, setDob] = useState('')
  const [email, setEmail] = useState('')
  const [guardian, setGuardian] = useState({ name: '', email: '', confirmed: false })
  const [school, setSchool] = useState('')
  const [yearGroup, setYearGroup] = useState('')
  const [statement, setStatement] = useState('')
  const [trackPrefs, setTrackPrefs] = useState<InternshipTrack[]>([])
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [cvUrl, setCvUrl] = useState('')
  const [cvUploading, setCvUploading] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const age = ageFromDob(dob)
  const isMinor = age !== null && age < 18

  useEffect(() => {
    // Older links carried these details in the address; remove them from it.
    if (window.location.search) window.history.replaceState(null, '', window.location.pathname)
    const storedDob = sessionStorage.getItem('intern_dob')
    const storedName = sessionStorage.getItem('intern_name')
    const storedParent = sessionStorage.getItem('intern_parent_email')
    if (storedDob) setDob(storedDob)
    if (storedName) setFullName(storedName)
    if (storedParent) setGuardian((g) => ({ ...g, email: storedParent }))
  }, [])

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) router.push(registerPath)
      else setEmail(user.email ?? '')
    })
  }, [router, registerPath])

  function toggleTrack(track: InternshipTrack) {
    setTrackPrefs((prev) => {
      if (prev.includes(track)) return prev.filter((t) => t !== track)
      if (prev.length >= 3) return prev
      return [...prev, track]
    })
  }

  function rankLabel(track: InternshipTrack) {
    const idx = trackPrefs.indexOf(track)
    if (idx === -1) return null
    return s.ranks[idx]
  }

  async function handleCvChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const allowed = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    if (!allowed.includes(file.type)) { setError(s.cvType); return }
    if (file.size > 5 * 1024 * 1024) { setError(t.common.fileTooBig); return }
    setError('')
    setCvFile(file)
    setCvUploading(true)
    try {
      const res = await fetch('/api/internship/cv-upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file_name: file.name, file_size: file.size, mime_type: file.type }),
      })
      const { upload_url, path, error: uploadErr } = await res.json()
      if (uploadErr) throw new Error(uploadErr)
      const uploaded = await fetch(upload_url, {
        method: 'PUT',
        headers: { 'Content-Type': file.type },
        body: file,
      })
      if (!uploaded.ok) throw new Error('upload failed')
      setCvUrl(path)
    } catch {
      setError(t.common.cvFailed)
      setCvFile(null)
    } finally {
      setCvUploading(false)
    }
  }

  const length = statementLength(statement, locale)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (age === null) { setError(t.common.dobInvalid); return }
    if (age < MIN_AGE) { setError(t.common.tooYoung); return }
    if (!length.ok) { setError(fmt(s.wordsError, { n: length.count })); return }
    if (trackPrefs.length === 0) { setError(s.trackRequired); return }
    const problem = isMinor ? checkGuardian(guardian, email) : null
    if (problem) { setError(guardianErrorText(t.guardian, problem)); return }

    setSubmitting(true)
    try {
      const res = await fetch('/api/internship/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          date_of_birth: dob,
          school_name: school,
          year_group: yearGroup,
          personal_statement: statement || null,
          cv_url: cvUrl || null,
          track_preferences: trackPrefs,
          locale,
          ...(isMinor && { guardian_name: guardian.name, guardian_email: guardian.email, guardian_confirmed: guardian.confirmed }),
        }),
      })
      const data = await res.json()
      // 409: this student already has an unfinished test, so continue with it.
      const alreadyApplied = res.status === 409 && !!data.assessment_id
      if (!res.ok && !alreadyApplied) throw new Error('not saved')
      if (!alreadyApplied) trackEvent('internship_apply', { track_count: trackPrefs.length, year_group: yearGroup })
      sessionStorage.removeItem('intern_dob')
      sessionStorage.removeItem('intern_name')
      sessionStorage.removeItem('intern_parent_email')
      router.push(`/assessment/${data.assessment_id}/question`)
    } catch {
      setError(t.common.failed)
    } finally {
      setSubmitting(false)
    }
  }

  const inputCls = 'w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white placeholder:text-white/20 text-sm focus:outline-none focus:border-[#818CF8]/50 focus:ring-1 focus:ring-[#818CF8]/20 transition-colors'
  // Letter spacing and monospace fonts break the joins between Arabic letters
  const mono = locale === 'ar' ? '' : 'font-mono uppercase tracking-[0.12em]'
  const labelCls = `block text-xs text-white/60 mb-2 ${mono}`

  return (
    <section lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className="relative overflow-hidden min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-24 bg-[#050505]">
      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />
      {/* Indigo glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-[#4F46E5] opacity-[0.07] blur-[120px]" />
      {/* Violet glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 w-[400px] h-[300px] rounded-full bg-[#7C3AED] opacity-[0.06] blur-[100px]" />

      <div className="relative z-10 max-w-4xl mx-auto w-full text-center mb-12">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-8">
          <span className={`inline-flex items-center gap-2 border border-white/[0.12] bg-white/[0.04] text-[11px] ${mono} text-white/60 px-3.5 py-1.5 rounded-full`}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] shadow-[0_0_6px_#4ade80] animate-pulse" />
            {s.badge}
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6 leading-[1.05]">
          <span className="text-white">{s.title[0]}</span>
          <br />
          <span className="bg-gradient-to-r from-[#818CF8] via-[#6366F1] to-[#A78BFA] bg-clip-text text-transparent">{s.title[1]}</span>
        </h1>

        <p className="text-lg sm:text-xl text-white/50 max-w-lg mx-auto leading-relaxed">
          {s.subtitle}
        </p>
      </div>

      {/* Form card */}
      <div className="relative z-10 w-full max-w-xl mx-auto">
        <div className="rounded-xl border border-white/[0.08] bg-[#0a0a0a] overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.6)]">
          {/* Window chrome */}
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            <span className="ms-auto text-[10px] text-white/20">{s.window}</span>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Name */}
            <div>
              <label htmlFor="full-name" className={labelCls}>{t.common.fullName}</label>
              <input
                id="full-name" required value={fullName} onChange={(e) => setFullName(e.target.value)}
                className={inputCls}
                placeholder={t.common.fullNamePlaceholder}
              />
            </div>

            {/* DOB */}
            <div>
              <label htmlFor="dob" className={labelCls}>{t.common.dob}</label>
              <input
                id="dob" type="date" required value={dob} onChange={(e) => setDob(e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                style={{ colorScheme: 'dark' }}
                className={inputCls}
              />
            </div>

            {/* Parent or guardian of an applicant under 18 */}
            {isMinor && <GuardianFields t={t.guardian} value={guardian} onChange={setGuardian} labelCls={labelCls} inputCls={inputCls} />}

            {/* School */}
            <div>
              <label htmlFor="school" className={labelCls}>{s.school}</label>
              <input
                id="school" required value={school} onChange={(e) => setSchool(e.target.value)}
                className={inputCls}
                placeholder={s.schoolPlaceholder}
              />
            </div>

            {/* Year group */}
            <div>
              <label htmlFor="year" className={labelCls}>{s.year}</label>
              <select
                id="year" required value={yearGroup} onChange={(e) => setYearGroup(e.target.value)}
                style={{ colorScheme: 'dark' }}
                className={inputCls}
              >
                <option value="" className="bg-[#0a0a0a]">{s.yearPlaceholder}</option>
                {SCHOOL_YEARS.map((y, i) => <option key={y} value={y} className="bg-[#0a0a0a]">{s.years[i]}</option>)}
              </select>
            </div>

            {/* Track preferences */}
            <div>
              <p className={labelCls}>
                {s.tracks}
                <span className="text-white/40 normal-case tracking-normal ms-1">({s.tracksNote})</span>
              </p>
              <div className="grid grid-cols-2 gap-2">
                {INTERNSHIP_TRACKS.map((track) => {
                  const selected = trackPrefs.includes(track)
                  const rank = rankLabel(track)
                  return (
                    <button
                      key={track}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleTrack(track)}
                      className={`relative flex items-center justify-between px-4 py-3 rounded-lg border text-sm font-medium transition-all text-start ${
                        selected
                          ? 'bg-[#4F46E5]/10 border-[#818CF8]/40 text-[#818CF8]'
                          : 'bg-white/[0.03] border-white/[0.08] text-white/60 hover:border-white/[0.2] hover:text-white/80'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="font-mono text-base opacity-60">{TRACK_ICONS[track]}</span>
                        <span className="text-xs">{s.trackNames[track]}</span>
                      </span>
                      {rank && (
                        <span className="ms-2 text-[10px] font-bold bg-gradient-to-r from-[#818CF8] to-[#A78BFA] bg-clip-text text-transparent">
                          {rank}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Personal statement */}
            <div>
              <label htmlFor="statement" className={labelCls}>
                {s.statement}
                <span className="text-white/40 normal-case tracking-normal ms-1">({s.statementNote})</span>
              </label>
              <textarea
                id="statement"
                rows={5}
                value={statement}
                onChange={(e) => setStatement(e.target.value)}
                className={`${inputCls} resize-none`}
                placeholder={s.statementPlaceholder}
              />
              <p className={`text-xs mt-1.5 ${length.ok ? 'text-white/40' : 'text-red-400'}`}>
                {fmt(s.words, { n: length.count })}
              </p>
            </div>

            {/* CV upload */}
            <div>
              <p className={labelCls}>
                {s.cv}
                <span className="text-white/40 normal-case tracking-normal ms-1">({s.cvNote})</span>
              </p>
              <input ref={fileInputRef} type="file" accept=".pdf,.docx" onChange={handleCvChange} className="hidden" />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={`w-full border-2 border-dashed rounded-lg px-4 py-4 text-sm transition-colors flex items-center justify-center gap-2 ${
                  cvFile
                    ? 'border-[#818CF8]/40 text-[#818CF8] bg-[#4F46E5]/5'
                    : 'border-white/[0.08] text-white/30 hover:border-white/[0.2] hover:text-white/50'
                }`}
              >
                {cvUploading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    {t.common.uploading}
                  </>
                ) : cvFile ? (
                  <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {cvFile.name}
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
                    {s.cvButton}
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="rounded-lg px-4 py-3 text-xs bg-red-500/10 border border-red-500/20 text-red-400">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || cvUploading}
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white px-6 py-3.5 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity shadow-[0_0_24px_rgba(99,102,241,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {s.submitting}
                </>
              ) : (
                <>
                  {s.submit}
                  <svg className="w-4 h-4 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-white/40 mt-4">
          {s.footer}
        </p>
      </div>
    </section>
  )
}
