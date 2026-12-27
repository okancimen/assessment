'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import Button from '@/components/ui/Button'
import Logo from '@/components/ui/Logo'
import { trackEvent } from '@/lib/analytics'

function TRRegisterForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get('redirect') ?? '/tr/dashboard'
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (password.length < 8) {
      setError('Şifre en az 8 karakter olmalıdır')
      setLoading(false)
      return
    }

    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName, locale: 'tr' } },
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    trackEvent('sign_up', { method: 'email' })
    void fetch('/api/user/update-location', { method: 'POST' })
    // API routes redirect and need cookies, so they need a full page load.
    if (redirectTo.startsWith('/api/')) window.location.href = redirectTo
    else router.push(redirectTo)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-semibold text-[#1d1d1f] mb-2 uppercase tracking-wide">Ad Soyad</label>
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-2xl border border-[#d2d2d7] focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent text-[#1d1d1f] placeholder-[#6e6e73] text-sm bg-[#f5f5f7]"
          placeholder="Ayşe Yılmaz"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#1d1d1f] mb-2 uppercase tracking-wide">E-posta</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-2xl border border-[#d2d2d7] focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent text-[#1d1d1f] placeholder-[#6e6e73] text-sm bg-[#f5f5f7]"
          placeholder="siz@ornek.com"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#1d1d1f] mb-2 uppercase tracking-wide">Şifre</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-2xl border border-[#d2d2d7] focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent text-[#1d1d1f] placeholder-[#6e6e73] text-sm bg-[#f5f5f7]"
          placeholder="Min. 8 karakter"
        />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 rounded-2xl px-4 py-3 text-xs text-red-600">
          {error}
        </div>
      )}

      <Button type="submit" className="w-full bg-[#4F46E5] hover:bg-[#4338CA] text-white" size="lg" loading={loading}>
        Hesap oluştur
      </Button>
    </form>
  )
}

export default function TRRegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f5f7] px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Logo size="lg" className="justify-center" href="/tr" />
          <h1 className="text-2xl font-bold text-[#1d1d1f] mt-7 mb-1 tracking-tight">Hesabınızı oluşturun</h1>
          <p className="text-sm text-[#6e6e73]">Ebeveyn olarak kayıt olun — tamamen ücretsiz</p>
        </div>

        <div className="bg-white rounded-3xl border border-[#d2d2d7] shadow-sm p-8">
          <Suspense fallback={null}>
            <TRRegisterForm />
          </Suspense>
        </div>

        <p className="text-center text-xs text-[#6e6e73] mt-6">
          Zaten hesabınız var mı?{' '}
          <Link href="/tr/auth/login" className="text-[#4F46E5] font-semibold hover:underline">
            Giriş yapın
          </Link>
        </p>

        <p className="text-center text-xs text-[#6e6e73] mt-3">
          Önce ne alacağınızı görmek ister misiniz?{' '}
          <Link href="/tr/ornek-rapor" className="text-[#4F46E5] font-semibold hover:underline">
            Örnek raporu inceleyin →
          </Link>
        </p>
      </div>
    </div>
  )
}
