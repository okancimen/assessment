'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { ageFromDob, checkGuardian, MIN_AGE } from '@/lib/guardian'
import { authErrorText, UNIVERSITY_YEARS, type FormStrings } from '@/lib/internship-i18n/forms'
import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'
import type { InternshipTrack } from '@/types'
import GuardianFields, { guardianErrorText } from './GuardianFields'

const TRACKS: { id: InternshipTrack; icon: string; color: string }[] = [
  { id: 'tech',              icon: '⬡', color: '#A78BFA' },
  { id: 'data_analytics',    icon: '◉', color: '#60A5FA' },
  { id: 'digital_marketing', icon: '◇', color: '#34D399' },
  { id: 'business',          icon: '◈', color: '#F59E0B' },
]

const LABEL = 'block text-xs text-white/60 mb-1.5'
const INPUT = 'w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#A78BFA]/50 transition-colors'

interface Props { locale: AssessmentLocale; t: FormStrings; fellowshipPath: string; schoolPath: string }

export default function FellowshipApplyForm({ locale, t, fellowshipPath, schoolPath }: Props) {
  const f = t.fellowship
  const router = useRouter()
  const [step, setStep] = useState<'auth' | 'details'>('auth')

  // Auth fields
  const [fullName, setFullName] = useState('')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [authMode, setAuthMode] = useState<'signup' | 'signin'>('signup')

  // Application fields
  const [dob, setDob]                 = useState('')
  const [guardian, setGuardian]       = useState({ name: '', email: '', confirmed: false })
  const [university, setUniversity]   = useState('')
  const [yearGroup, setYearGroup]     = useState('')
  const [track, setTrack]             = useState('')
  const [statement, setStatement]     = useState('')
  const [cvFile, setCvFile]           = useState<File | null>(null)

  const age = ageFromDob(dob)
  const isMinor = age !== null && age < 18

  const fileInputRef = useRef<HTMLInputElement>(null)

  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [uploadStatus, setUploadStatus] = useState('')

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const supabase = createClient()

      if (authMode === 'signup') {
        if (!fullName.trim()) { setError(t.common.fullNamePlaceholder); setLoading(false); return }
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName, account_type: 'student' } },
        })
        if (signUpError) { setError(authErrorText(t, signUpError)); setLoading(false); return }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password })
        if (signInError) { setError(authErrorText(t, signInError)); setLoading(false); return }
      }

      setStep('details')
    } catch {
      setError(t.common.failed)
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!university.trim()) { setError(f.universityRequired); return }
    if (!yearGroup)          { setError(f.yearRequired); return }
    if (!track)              { setError(f.trackRequired); return }
    if (age === null)        { setError(t.common.dobInvalid); return }
    if (age < MIN_AGE) { setError(t.common.tooYoung); return }
    const problem = isMinor ? checkGuardian(guardian, email) : null
    if (problem)             { setError(guardianErrorText(t.guardian, problem)); return }

    setLoading(true)
    let cvUrl: string | null = null

    try {
      // Upload CV if provided
      if (cvFile) {
        setUploadStatus(t.common.uploading)
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()
        const path = `${user?.id ?? 'anon'}/${Date.now()}.pdf`
        const { error: uploadError } = await supabase.storage
          .from('fellowship-cvs')
          .upload(path, cvFile, { contentType: 'application/pdf' })
        if (uploadError) {
          setError(t.common.cvFailed)
          setLoading(false)
          setUploadStatus('')
          return
        }
        cvUrl = path // private bucket: admins open it through a short-lived link
        setUploadStatus('')
      }

      const res = await fetch('/api/work-experience/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName || email.split('@')[0],
          date_of_birth: dob,
          locale,
          ...(isMinor && { guardian_name: guardian.name, guardian_email: guardian.email, guardian_confirmed: guardian.confirmed }),
          university_name: university,
          year_group: yearGroup,
          track_preference: track,
          personal_statement: statement,
          cv_url: cvUrl,
        }),
      })
      const data = await res.json()
      if (!res.ok) { setError(t.common.failed); setLoading(false); return }
      router.push(`/assessment/${data.assessment_id}/question`)
    } catch {
      setError(t.common.failed)
      setLoading(false)
      setUploadStatus('')
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null
    if (file && file.type !== 'application/pdf') {
      setError(f.pdfOnly)
      setCvFile(null)
      e.target.value = ''
      return
    }
    if (file && file.size > 5 * 1024 * 1024) {
      setError(t.common.fileTooBig)
      setCvFile(null)
      e.target.value = ''
      return
    }
    setError('')
    setCvFile(file)
  }

  return (
    <main lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-16">
      {/* Glow */}
      <div className="pointer-events-none fixed left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full opacity-[0.08] blur-0 sm:blur-[120px]" style={{ background: '#A78BFA' }} />

      <div className="relative w-full max-w-md">
        {/* Back */}
        <div className="mb-8">
          <Link href={fellowshipPath} className="text-sm text-white/40 hover:text-white/70 transition-colors">
            <span className="inline-block rtl:rotate-180">←</span> {f.back}
          </Link>
        </div>

        <div className="border border-white/[0.08] rounded-2xl p-8 bg-white/[0.02] backdrop-blur-sm">

          {/* Step indicator */}
          <div className="flex items-center gap-3 mb-8">
            {f.steps.map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                {i > 0 && <div className="w-8 h-px bg-white/10" />}
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-colors"
                    style={
                      (i === 0 && (step === 'auth' || step === 'details')) || (i === 1 && step === 'details')
                        ? { background: '#A78BFA', color: '#000' }
                        : { background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.4)' }
                    }
                  >
                    {i === 0 && step === 'details' ? '✓' : i + 1}
                  </div>
                  <span className={`text-xs ${(i === 0 && step === 'auth') || (i === 1 && step === 'details') ? 'text-white' : 'text-white/40'}`}>
                    {label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* ── Step 1: Auth ── */}
          {step === 'auth' && (
            <form onSubmit={handleAuth} className="space-y-5">
              <div>
                <h1 className="text-xl font-bold text-white mb-1">{f.accountTitle}</h1>
                <p className="text-sm text-gray-400">{f.accountText[0]}<Link href={schoolPath} className="text-[#A78BFA] hover:underline">{f.accountText[1]}</Link>{f.accountText[2]}</p>
              </div>

              {/* Toggle */}
              <div className="flex rounded-lg border border-white/[0.08] p-1 gap-1">
                {(['signup', 'signin'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setAuthMode(mode)}
                    className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      authMode === mode ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/60'
                    }`}
                  >
                    {mode === 'signup' ? f.newAccount : t.common.signIn}
                  </button>
                ))}
              </div>

              {authMode === 'signup' && (
                <div>
                  <label htmlFor="full-name" className={LABEL}>{t.common.fullName}</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    id="full-name"
                    placeholder={t.common.fullNamePlaceholder}
                    required
                    className={INPUT}
                  />
                </div>
              )}

              <div>
                <label htmlFor="email" className={LABEL}>{f.email}</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  id="email"
                  dir="ltr"
                  placeholder="you@university.edu"
                  required
                  className={INPUT}
                />
              </div>

              <div>
                <label htmlFor="password" className={LABEL}>{t.common.password}</label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  id="password"
                  dir="ltr"
                  placeholder={t.common.passwordPlaceholder}
                  required
                  minLength={8}
                  className={INPUT}
                />
              </div>

              {error && <p className="text-red-400 text-sm">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl font-semibold text-black text-sm transition-all hover:opacity-90 disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)', boxShadow: '0 0 24px rgba(167,139,250,0.25)' }}
              >
                {loading ? t.common.wait : authMode === 'signup' ? f.continueNew : f.continueSignIn}
              </button>
            </form>
          )}

          {/* ── Step 2: Application details ── */}
          {step === 'details' && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h1 className="text-xl font-bold text-white mb-1">{f.title}</h1>
                <p className="text-sm text-gray-400">{f.subtitle}</p>
              </div>

              {/* Date of birth */}
              <div>
                <label htmlFor="dob" className={LABEL}>{t.common.dob}</label>
                <input
                  id="dob" type="date" required value={dob} onChange={e => setDob(e.target.value)}
                  max={new Date().toISOString().split('T')[0]}
                  style={{ colorScheme: 'dark' }}
                  className={INPUT}
                />
              </div>

              {/* Parent or guardian of an applicant under 18 */}
              {isMinor && <GuardianFields t={t.guardian} value={guardian} onChange={setGuardian} labelCls={LABEL} inputCls={INPUT} />}

              {/* University */}
              <div>
                <label htmlFor="university" className={LABEL}>{f.university}</label>
                <input
                  type="text"
                  value={university}
                  onChange={e => setUniversity(e.target.value)}
                  id="university"
                  placeholder={f.universityPlaceholder}
                  required
                  className={INPUT}
                />
              </div>

              {/* Year group */}
              <div>
                <p className={LABEL}>{f.year}</p>
                <div className="grid grid-cols-2 gap-2">
                  {UNIVERSITY_YEARS.map((y, i) => (
                    <button
                      key={y}
                      type="button"
                      aria-pressed={yearGroup === y}
                      onClick={() => setYearGroup(y)}
                      className={`py-2.5 px-3 rounded-lg text-sm font-medium border transition-colors ${
                        yearGroup === y
                          ? 'border-[#A78BFA]/60 bg-[#A78BFA]/10 text-[#A78BFA]'
                          : 'border-white/[0.08] bg-white/[0.02] text-white/50 hover:border-white/20 hover:text-white/80'
                      }`}
                    >
                      {f.years[i]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Track */}
              <div>
                <p className={LABEL}>{f.track}</p>
                <div className="space-y-2">
                  {TRACKS.map(({ id, icon, color }) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={track === id}
                      onClick={() => setTrack(id)}
                      className={`w-full flex items-center gap-3 py-3 px-4 rounded-lg text-sm border transition-colors text-start ${
                        track === id
                          ? 'border-white/20 bg-white/[0.06] text-white'
                          : 'border-white/[0.06] bg-white/[0.02] text-white/50 hover:border-white/[0.12] hover:text-white/70'
                      }`}
                    >
                      <span style={{ color }}>{icon}</span>
                      {f.tracks[id]}
                    </button>
                  ))}
                </div>
              </div>

              {/* CV upload */}
              <div>
                <p className={LABEL}>
                  {f.cv} <span className="text-white/40">({f.cvNote})</span>
                </p>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className={`relative flex items-center gap-3 px-4 py-3.5 rounded-lg border cursor-pointer transition-colors ${
                    cvFile
                      ? 'border-[#A78BFA]/40 bg-[#A78BFA]/[0.06]'
                      : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20'
                  }`}
                >
                  <span className="text-lg" style={{ color: cvFile ? '#A78BFA' : 'rgba(255,255,255,0.3)' }}>
                    {cvFile ? '✓' : '↑'}
                  </span>
                  <div className="flex-1 min-w-0">
                    {cvFile ? (
                      <p className="text-sm text-white truncate">{cvFile.name}</p>
                    ) : (
                      <p className="text-sm text-white/30">{f.cvButton}</p>
                    )}
                  </div>
                  {cvFile && (
                    <button
                      type="button"
                      onClick={e => { e.stopPropagation(); setCvFile(null); if (fileInputRef.current) fileInputRef.current.value = '' }}
                      aria-label={f.removeCv}
                      className="text-white/30 hover:text-white/60 text-xs px-1 transition-colors"
                    >
                      ✕
                    </button>
                  )}
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>

              {/* Optional statement */}
              <div>
                <label htmlFor="statement" className={LABEL}>
                  {f.statement} <span className="text-white/40">({f.statementNote})</span>
                </label>
                <textarea
                  value={statement}
                  onChange={e => setStatement(e.target.value)}
                  rows={4}
                  id="statement"
                  placeholder={f.statementPlaceholder}
                  className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#A78BFA]/50 transition-colors resize-none"
                />
              </div>

              {error && <p className="text-red-400 text-sm">{error}</p>}
              {uploadStatus && <p className="text-[#A78BFA] text-sm">{uploadStatus}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl font-semibold text-black text-sm transition-all hover:opacity-90 disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)', boxShadow: '0 0 24px rgba(167,139,250,0.25)' }}
              >
                {loading ? (uploadStatus || f.submitting) : f.submit}
              </button>

              <p className="text-xs text-center text-white/50">
                {f.cost}
              </p>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}
