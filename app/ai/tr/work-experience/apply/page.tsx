'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

const TRACKS = [
  { id: 'tech',               label: 'YZ & Yazılım Mühendisliği',           icon: '⬡', color: '#A78BFA' },
  { id: 'data_analytics',    label: 'Veri Analitiği & Mühendisliği',        icon: '◉', color: '#60A5FA' },
  { id: 'digital_marketing', label: 'Dijital Büyüme & Pazarlama',           icon: '◇', color: '#34D399' },
  { id: 'business',          label: 'İş Geliştirme & Teknoloji Araştırması', icon: '◈', color: '#F59E0B' },
]

const YEAR_GROUPS = ['1. Yıl', '2. Yıl', 'Staj Yılı', 'Son Yıl']

export default function WorkExperienceApplyTRPage() {
  const router = useRouter()
  const [step, setStep] = useState<'auth' | 'details'>('auth')

  const [fullName, setFullName] = useState('')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [authMode, setAuthMode] = useState<'signup' | 'signin'>('signup')

  const [university, setUniversity]   = useState('')
  const [yearGroup, setYearGroup]     = useState('')
  const [track, setTrack]             = useState('')
  const [statement, setStatement]     = useState('')
  const [cvFile, setCvFile]           = useState<File | null>(null)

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
        if (!fullName.trim()) { setError('Ad soyad zorunludur'); setLoading(false); return }
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        })
        if (signUpError) { setError(signUpError.message); setLoading(false); return }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password })
        if (signInError) { setError(signInError.message); setLoading(false); return }
      }
      setStep('details')
    } catch {
      setError('Bir şeyler ters gitti. Lütfen tekrar dene.')
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!university.trim()) { setError('Üniversite adı zorunludur'); return }
    if (!yearGroup)          { setError('Yıl grubu zorunludur'); return }
    if (!track)              { setError('Lütfen bir kariyer alanı seç'); return }

    setLoading(true)
    let cvUrl: string | null = null

    try {
      if (cvFile) {
        setUploadStatus('CV yükleniyor…')
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()
        const path = `${user?.id ?? 'anon'}/${Date.now()}.pdf`
        const { error: uploadError } = await supabase.storage
          .from('fellowship-cvs')
          .upload(path, cvFile, { contentType: 'application/pdf' })
        if (uploadError) {
          setError(`CV yükleme başarısız: ${uploadError.message}`)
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
          university_name: university,
          year_group: yearGroup,
          track_preference: track,
          personal_statement: statement,
          cv_url: cvUrl,
        }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || 'Başvuru başarısız oldu'); setLoading(false); return }
      router.push(`/assessment/${data.assessment_id}/question`)
    } catch {
      setError('Bir şeyler ters gitti. Lütfen tekrar dene.')
      setLoading(false)
      setUploadStatus('')
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null
    if (file && file.type !== 'application/pdf') {
      setError('Yalnızca PDF dosyaları kabul edilir.')
      setCvFile(null)
      e.target.value = ''
      return
    }
    if (file && file.size > 5 * 1024 * 1024) {
      setError("CV 5 MB'dan küçük olmalıdır.")
      setCvFile(null)
      e.target.value = ''
      return
    }
    setError('')
    setCvFile(file)
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-16">
      <div className="pointer-events-none fixed left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full opacity-[0.08] blur-0 sm:blur-[120px]" style={{ background: '#A78BFA' }} />

      <div className="relative w-full max-w-md">
        <div className="mb-8">
          <Link href="/tr/work-experience" className="text-sm text-white/40 hover:text-white/70 transition-colors">
            ← Programa Dön
          </Link>
        </div>

        <div className="border border-white/[0.08] rounded-2xl p-8 bg-white/[0.02] backdrop-blur-sm">

          {/* Adım göstergesi */}
          <div className="flex items-center gap-3 mb-8">
            {(['Hesap', 'Başvuru'] as const).map((label, i) => (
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

          {/* Adım 1: Hesap */}
          {step === 'auth' && (
            <form onSubmit={handleAuth} className="space-y-5">
              <div>
                <h1 className="text-xl font-bold text-white mb-1">Hesabını oluştur</h1>
                <p className="text-sm text-gray-400">Program başvuruna başla. Test ücretsizdir. Program ücretlidir: 3 ay için toplam 4.500 ABD doları. Bu form üniversite öğrencileri içindir. Lisede misin? <Link href="/apply" className="text-[#A78BFA] hover:underline">Lise öğrencileri için testi çöz</Link>.</p>
              </div>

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
                    {mode === 'signup' ? 'Yeni hesap' : 'Giriş yap'}
                  </button>
                ))}
              </div>

              {authMode === 'signup' && (
                <div>
                  <label className="block text-xs text-white/50 mb-1.5">Ad soyad</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="Adın ve soyadın"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#A78BFA]/50 transition-colors"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs text-white/50 mb-1.5">Üniversite e-postası</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="sen@universite.edu.tr"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#A78BFA]/50 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs text-white/50 mb-1.5">Şifre</label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Min. 8 karakter"
                  required
                  minLength={8}
                  className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#A78BFA]/50 transition-colors"
                />
              </div>

              {error && <p className="text-red-400 text-sm">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl font-semibold text-black text-sm transition-all hover:opacity-90 disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)', boxShadow: '0 0 24px rgba(167,139,250,0.25)' }}
              >
                {loading ? 'Lütfen bekle…' : authMode === 'signup' ? 'Hesap oluştur & devam et' : 'Giriş yap & devam et'}
              </button>
            </form>
          )}

          {/* Adım 2: Başvuru detayları */}
          {step === 'details' && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h1 className="text-xl font-bold text-white mb-1">Başvurun</h1>
                <p className="text-sm text-gray-400">Tamamlamak 2 dakika sürer.</p>
              </div>

              <div>
                <label className="block text-xs text-white/50 mb-1.5">Üniversite adı</label>
                <input
                  type="text"
                  value={university}
                  onChange={e => setUniversity(e.target.value)}
                  placeholder="örn. İstanbul Teknik Üniversitesi"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#A78BFA]/50 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs text-white/50 mb-1.5">Yıl grubu</label>
                <div className="grid grid-cols-2 gap-2">
                  {YEAR_GROUPS.map(y => (
                    <button
                      key={y}
                      type="button"
                      onClick={() => setYearGroup(y)}
                      className={`py-2.5 px-3 rounded-lg text-sm font-medium border transition-colors ${
                        yearGroup === y
                          ? 'border-[#A78BFA]/60 bg-[#A78BFA]/10 text-[#A78BFA]'
                          : 'border-white/[0.08] bg-white/[0.02] text-white/50 hover:border-white/20 hover:text-white/80'
                      }`}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs text-white/50 mb-1.5">Kariyer alanı</label>
                <div className="space-y-2">
                  {TRACKS.map(t => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTrack(t.id)}
                      className={`w-full flex items-center gap-3 py-3 px-4 rounded-lg text-sm border transition-colors text-left ${
                        track === t.id
                          ? 'border-white/20 bg-white/[0.06] text-white'
                          : 'border-white/[0.06] bg-white/[0.02] text-white/50 hover:border-white/[0.12] hover:text-white/70'
                      }`}
                    >
                      <span style={{ color: t.color }}>{t.icon}</span>
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs text-white/50 mb-1.5">
                  CV / Özgeçmiş <span className="text-white/25">(isteğe bağlı · PDF · maks. 5 MB)</span>
                </label>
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
                      <p className="text-sm text-white/30">{"CV'ni eklemek için tıkla (PDF)"}</p>
                    )}
                  </div>
                  {cvFile && (
                    <button
                      type="button"
                      onClick={e => { e.stopPropagation(); setCvFile(null); if (fileInputRef.current) fileInputRef.current.value = '' }}
                      className="text-white/30 hover:text-white/60 text-xs px-1 transition-colors"
                    >
                      ✕
                    </button>
                  )}
                </div>
                <input ref={fileInputRef} type="file" accept="application/pdf" onChange={handleFileChange} className="hidden" />
              </div>

              <div>
                <label className="block text-xs text-white/50 mb-1.5">
                  Kişisel beyan <span className="text-white/25">(isteğe bağlı · 50–300 kelime)</span>
                </label>
                <textarea
                  value={statement}
                  onChange={e => setStatement(e.target.value)}
                  rows={4}
                  placeholder="Bu programa neden ilgi duyuyorsun? Ne inşa etmeyi umuyorsun?"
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
                {loading ? (uploadStatus || 'Test başlatılıyor…') : '20 Dakikalık Teste Başla →'}
              </button>

              <p className="text-xs text-center text-white/25">
                Test ücretsizdir. Sana yer verilirse program ücreti 3 ay için toplam 4.500 ABD dolarıdır.
              </p>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}
