'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { ageFromDob, MIN_AGE } from '@/lib/guardian'
import { authErrorText, type FormStrings } from '@/lib/internship-i18n/forms'
import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'

interface Props { locale: AssessmentLocale; t: FormStrings; applyPath: string }

function RegisterForm({ locale, t, applyPath }: Props) {
  const r = t.register
  const router = useRouter()
  const searchParams = useSearchParams()
  const childId = searchParams.get('child_id')

  const [sessionReady, setSessionReady] = useState(false)
  const [isInvited, setIsInvited] = useState(false)
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    password: '',
    date_of_birth: '',
    parent_email: '',
    gdpr_consent: false,
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function set(key: string, value: string | boolean) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  const age = ageFromDob(form.date_of_birth)
  const needsConsent = age !== null && age < 16

  useEffect(() => {
    if (!childId) { setSessionReady(true); return }
    const supabase = createClient()
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setIsInvited(true)
        setForm((f) => ({ ...f, email: session.user.email ?? '', full_name: session.user.user_metadata?.full_name ?? '' }))
      }
      setSessionReady(true)
    })
  }, [childId])

  async function handleInviteSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (age === null) { setError(t.common.dobInvalid); return }
    if (age < MIN_AGE) { setError(t.common.tooYoung); return }
    if (needsConsent && !form.gdpr_consent) {
      setError(r.under16Required)
      return
    }
    setLoading(true)
    try {
      const supabase = createClient()
      const { error: updateError } = await supabase.auth.updateUser({
        password: form.password,
        data: { full_name: form.full_name },
      })
      if (updateError) throw updateError
      const res = await fetch('/api/internship/complete-invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ child_id: childId }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      sessionStorage.setItem('intern_dob', form.date_of_birth)
      sessionStorage.setItem('intern_name', form.full_name)
      void fetch('/api/user/update-location', { method: 'POST' })
      // Personal details stay in sessionStorage: the address is seen by server logs and analytics.
      router.push(applyPath)
    } catch (err) {
      setError(authErrorText(t, err as { code?: string; message?: string }))
    } finally {
      setLoading(false)
    }
  }

  async function handleSignUpSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (age === null) { setError(t.common.dobInvalid); return }
    if (age < MIN_AGE) { setError(t.common.tooYoung); return }
    if (needsConsent && !form.gdpr_consent) {
      setError(r.under16Required)
      return
    }
    setLoading(true)
    try {
      const supabase = createClient()
      const { error: signUpError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: { data: { full_name: form.full_name, account_type: 'student' } },
      })
      if (signUpError) throw signUpError
      sessionStorage.setItem('intern_dob', form.date_of_birth)
      sessionStorage.setItem('intern_name', form.full_name)
      if (form.parent_email) sessionStorage.setItem('intern_parent_email', form.parent_email)
      void fetch('/api/user/update-location', { method: 'POST' })
      // Personal details stay in sessionStorage: the address is seen by server logs and analytics.
      router.push(applyPath)
    } catch (err) {
      setError(authErrorText(t, err as { code?: string; message?: string }))
    } finally {
      setLoading(false)
    }
  }

  const inputCls = 'w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white placeholder:text-white/20 text-sm focus:outline-none focus:border-[#818CF8]/50 focus:ring-1 focus:ring-[#818CF8]/20 transition-colors'
  // Letter spacing and monospace fonts break the joins between Arabic letters
  const mono = locale === 'ar' ? '' : 'font-mono uppercase tracking-[0.12em]'
  const labelCls = `block text-xs text-white/60 mb-2 ${mono}`

  if (!sessionReady) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#818CF8] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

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
            {isInvited ? r.badgeInvited : r.badge}
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6 leading-[1.05]">
          {isInvited ? (
            <>
              <span className="text-white">{r.titleInvited[0]}</span>
              <br />
              <span className="bg-gradient-to-r from-[#818CF8] via-[#6366F1] to-[#A78BFA] bg-clip-text text-transparent">{r.titleInvited[1]}</span>
            </>
          ) : (
            <>
              <span className="text-white">{r.title[0]}</span>
              <br />
              <span className="bg-gradient-to-r from-[#818CF8] via-[#6366F1] to-[#A78BFA] bg-clip-text text-transparent">{r.title[1]}</span>
            </>
          )}
        </h1>

        <p className="text-lg sm:text-xl text-white/50 max-w-md mx-auto leading-relaxed">
          {isInvited
            ? r.invitedText
            : <>{r.haveAccount}{' '}<Link href={`/auth/login?redirect=${encodeURIComponent(applyPath)}`} className="bg-gradient-to-r from-[#818CF8] to-[#A78BFA] bg-clip-text text-transparent font-semibold hover:opacity-80 transition-opacity">{t.common.signIn} <span className="inline-block rtl:rotate-180">→</span></Link></>
          }
        </p>
      </div>

      {/* Form card */}
      <div className="relative z-10 w-full max-w-md mx-auto">
        <div className="rounded-xl border border-white/[0.08] bg-[#0a0a0a] overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.6)]">
          {/* Window chrome */}
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            <span className="ms-auto text-[10px] text-white/20">
              {isInvited ? r.windowInvited : r.window}
            </span>
          </div>

          <form
            onSubmit={isInvited ? handleInviteSubmit : handleSignUpSubmit}
            className="p-6 space-y-5"
          >
            {/* Full name */}
            <div>
              <label htmlFor="full-name" className={labelCls}>{t.common.fullName}</label>
              <input
                id="full-name" type="text" required value={form.full_name} onChange={(e) => set('full_name', e.target.value)}
                className={inputCls}
                placeholder={t.common.fullNamePlaceholder}
              />
            </div>

            {/* Email — editable for self-reg, read-only for invited */}
            {!isInvited ? (
              <div>
                <label htmlFor="email" className={labelCls}>{r.email}</label>
                <input
                  id="email" type="email" dir="ltr" required value={form.email} onChange={(e) => set('email', e.target.value)}
                  className={inputCls}
                  placeholder="you@example.com"
                />
              </div>
            ) : (
              <div>
                <label htmlFor="email" className={labelCls}>{r.email}</label>
                <input
                  id="email" type="email" dir="ltr" disabled value={form.email}
                  className={`${inputCls} opacity-40 cursor-not-allowed`}
                />
              </div>
            )}

            {/* Password */}
            <div>
              <label htmlFor="password" className={labelCls}>{isInvited ? r.setPassword : t.common.password}</label>
              <input
                id="password" type="password" dir="ltr" required minLength={8} value={form.password} onChange={(e) => set('password', e.target.value)}
                className={inputCls}
                placeholder={t.common.passwordPlaceholder}
              />
            </div>

            {/* Date of birth */}
            <div>
              <label htmlFor="dob" className={labelCls}>{t.common.dob}</label>
              <input
                id="dob" type="date" required value={form.date_of_birth} onChange={(e) => set('date_of_birth', e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                style={{ colorScheme: 'dark' }}
                className={inputCls}
              />
            </div>

            {/* Parent email (self-reg only) */}
            {!isInvited && (
              <div>
                <label htmlFor="parent-email" className={labelCls}>
                  {r.parentEmail}
                  <span className="text-white/40 normal-case tracking-normal ms-1">({t.common.optional})</span>
                </label>
                <input
                  id="parent-email" type="email" dir="ltr" value={form.parent_email} onChange={(e) => set('parent_email', e.target.value)}
                  className={inputCls}
                  placeholder="parent@example.com"
                />
                <p className="text-xs text-white/40 mt-1.5">
                  {r.parentEmailNote}
                </p>
              </div>
            )}

            {/* GDPR consent for under-16 */}
            {needsConsent && (
              <label className="flex items-start gap-3 cursor-pointer">
                <div className="relative mt-0.5 flex-shrink-0">
                  <input
                    type="checkbox" checked={form.gdpr_consent} onChange={(e) => set('gdpr_consent', e.target.checked)}
                    className="sr-only"
                  />
                  <div className={`w-4 h-4 rounded border transition-colors ${form.gdpr_consent ? 'bg-[#4F46E5] border-[#4F46E5]' : 'bg-white/[0.04] border-white/[0.15]'}`}>
                    {form.gdpr_consent && (
                      <svg className="w-3 h-3 text-white m-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
                <span className="text-sm text-white/40 leading-relaxed">
                  {r.under16}
                </span>
              </label>
            )}

            {error && (
              <div className="rounded-lg px-4 py-3 text-xs bg-red-500/10 border border-red-500/20 text-red-400">
                {error}
              </div>
            )}

            <button
              type="submit" disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white px-6 py-3.5 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity shadow-[0_0_24px_rgba(99,102,241,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {isInvited ? r.submittingInvited : r.submitting}
                </>
              ) : (
                <>
                  {isInvited ? r.submitInvited : r.submit}
                  <svg className="w-4 h-4 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-white/40 mt-4">
          {r.footer}
        </p>
      </div>
    </section>
  )
}

export default function SchoolRegisterForm(props: Props) {
  return (
    <Suspense>
      <RegisterForm {...props} />
    </Suspense>
  )
}
