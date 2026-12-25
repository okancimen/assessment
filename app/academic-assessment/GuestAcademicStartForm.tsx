'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { trackEvent } from '@/lib/analytics'

type Strings = {
  namePlaceholder: string
  agePlaceholder: string
  submitLabel: string
  loadingLabel: string
  disclaimer: string
  errorFallback: string
  resumeHeading: string
  resumeSub: string
  resumeCta: string
  resumeStartNew: string
  /** Link to the English test, for children taught in English. Not shown on the English page. */
  englishVersion?: string
}

const STRINGS: Record<string, Strings> = {
  en: {
    namePlaceholder: "Child's first name",
    agePlaceholder: 'Age',
    submitLabel: 'Start Free Assessment',
    loadingLabel: 'Starting…',
    disclaimer: 'No account needed · first subject ~10 min · full report 30–45 min',
    errorFallback: 'Something went wrong. Please try again.',
    resumeHeading: "'s assessment is in progress",
    resumeSub: 'Pick up exactly where you left off — your answers are saved.',
    resumeCta: 'Continue assessment →',
    resumeStartNew: 'Start a new one instead',
  },
  tr: {
    namePlaceholder: 'Çocuğun adı',
    agePlaceholder: 'Yaş',
    submitLabel: 'Ücretsiz Değerlendirmeyi Başlat',
    loadingLabel: 'Başlatılıyor…',
    disclaimer: 'Hesap gerekmez · ilk konu ~10 dk · tam rapor 30–45 dk',
    errorFallback: 'Bir hata oluştu. Lütfen tekrar deneyin.',
    resumeHeading: ' — değerlendirme devam ediyor',
    resumeSub: 'Kaldığınız yerden devam edin — cevaplarınız kaydedildi.',
    resumeCta: 'Değerlendirmeye devam et →',
    resumeStartNew: 'Yeni bir tane başlat',
    englishVersion: 'Çocuğunuz İngilizce mi eğitim alıyor? Testi İngilizce çözün',
  },
  fr: {
    namePlaceholder: "Prénom de l'enfant",
    agePlaceholder: 'Âge',
    submitLabel: "Commencer l'évaluation gratuite",
    loadingLabel: 'Démarrage…',
    disclaimer: 'Sans compte · 1er sujet ~10 min · rapport complet 30–45 min',
    errorFallback: 'Une erreur est survenue. Veuillez réessayer.',
    resumeHeading: ' — évaluation en cours',
    resumeSub: 'Reprenez exactement là où vous vous étiez arrêté.',
    resumeCta: "Continuer l'évaluation →",
    resumeStartNew: 'Recommencer depuis le début',
    englishVersion: 'Votre enfant étudie en anglais ? Passez le test en anglais',
  },
  es: {
    namePlaceholder: 'Nombre del niño/a',
    agePlaceholder: 'Edad',
    submitLabel: 'Iniciar evaluación gratuita',
    loadingLabel: 'Iniciando…',
    disclaimer: 'Sin cuenta · 1er tema ~10 min · informe completo 30–45 min',
    errorFallback: 'Algo salió mal. Por favor inténtalo de nuevo.',
    resumeHeading: ' — evaluación en curso',
    resumeSub: 'Continúa exactamente donde lo dejaste — tus respuestas están guardadas.',
    resumeCta: 'Continuar evaluación →',
    resumeStartNew: 'Empezar una nueva',
    englishVersion: '¿Tu hijo/a estudia en inglés? Haz la prueba en inglés',
  },
  ar: {
    namePlaceholder: 'اسم الطفل',
    agePlaceholder: 'العمر',
    submitLabel: 'ابدأ التقييم المجاني',
    loadingLabel: '…جارٍ البدء',
    disclaimer: 'لا حاجة لحساب · أول موضوع ~١٠ دقائق · تقرير كامل ٣٠–٤٥ دقيقة',
    errorFallback: 'حدث خطأ ما. يرجى المحاولة مرة أخرى.',
    resumeHeading: ' — التقييم جارٍ',
    resumeSub: 'تابع من حيث توقفت — إجاباتك محفوظة.',
    resumeCta: '← متابعة التقييم',
    resumeStartNew: 'ابدأ تقييماً جديداً',
    englishVersion: 'هل يدرس طفلك بالإنجليزية؟ أجرِ الاختبار بالإنجليزية',
  },
  ru: {
    namePlaceholder: 'Имя ребёнка',
    agePlaceholder: 'Возраст',
    submitLabel: 'Начать бесплатную оценку',
    loadingLabel: 'Запуск…',
    disclaimer: 'Без регистрации · 1-й раздел ~10 мин · полный отчёт 30–45 мин',
    errorFallback: 'Что-то пошло не так. Попробуйте ещё раз.',
    resumeHeading: ' — оценка в процессе',
    resumeSub: 'Продолжите с того места, где остановились — ответы сохранены.',
    resumeCta: 'Продолжить оценку →',
    resumeStartNew: 'Начать заново',
    englishVersion: 'Ребёнок учится на английском? Пройдите тест на английском',
  },
  zh: {
    namePlaceholder: '孩子的名字',
    agePlaceholder: '年龄',
    submitLabel: '开始免费测评',
    loadingLabel: '启动中…',
    disclaimer: '无需注册 · 首科目约10分钟 · 完整报告约30–45分钟',
    errorFallback: '出现错误，请重试。',
    resumeHeading: '的测评正在进行中',
    resumeSub: '从上次中断的地方继续——您的答案已保存。',
    resumeCta: '继续测评 →',
    resumeStartNew: '重新开始',
    englishVersion: '孩子接受英语授课？请做英文版测评',
  },
}

interface ResumeMeta { assessmentId: string; name: string }

export default function GuestAcademicStartForm({ locale = 'en' }: { locale?: string }) {
  const router = useRouter()
  const s = STRINGS[locale] ?? STRINGS.en
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [resumeSessions, setResumeSessions] = useState<ResumeMeta[]>([])
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const sessions: ResumeMeta[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (!key?.startsWith('guestAcMeta_')) continue
      try {
        const meta = JSON.parse(localStorage.getItem(key) ?? '{}') as ResumeMeta
        if (meta.assessmentId && meta.name) sessions.push(meta)
      } catch { /* ignore corrupt entries */ }
    }
    setResumeSessions(sessions)
    setShowForm(sessions.length === 0)
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const res = await fetch('/api/assessment/guest-start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name.trim(), age: Number(age), locale }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      setError(locale === 'en' && data.error ? data.error : s.errorFallback)
      setLoading(false)
      return
    }
    localStorage.setItem(`guestToken_${data.assessmentId}`, data.guestToken)
    localStorage.setItem(`guestAcMeta_${data.assessmentId}`, JSON.stringify({ assessmentId: data.assessmentId, name: name.trim() }))
    trackEvent('guest_assessment_started', { label: locale })
    router.push(`/assessment/${data.assessmentId}/question`)
  }

  // Show resume cards for existing sessions, with option to start fresh
  if (resumeSessions.length > 0 && !showForm) {
    return (
      <div className="flex flex-col gap-3 w-full max-w-sm mx-auto">
        {resumeSessions.map((session) => (
          <div key={session.assessmentId} className="rounded-2xl border border-indigo-200 bg-indigo-50 p-5 text-start space-y-3">
            <div>
              <p className="font-bold text-[#1d1d1f] text-base">
                {session.name}{s.resumeHeading}
              </p>
              <p className="text-sm text-[#6e6e73] mt-0.5">{s.resumeSub}</p>
            </div>
            <button
              onClick={() => router.push(`/assessment/${session.assessmentId}/question`)}
              className="w-full bg-[#4F46E5] hover:bg-indigo-700 text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors"
            >
              {s.resumeCta}
            </button>
          </div>
        ))}
        <button
          onClick={() => setShowForm(true)}
          className="text-sm text-[#6e6e73] hover:text-[#1d1d1f] py-1 transition-colors"
        >
          {s.resumeStartNew}
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      toolname="start_academic_assessment"
      tooldescription="Start a free academic assessment for a child. Enter the child's name and age to begin."
      toolautosubmit
      className="flex flex-col items-center gap-4 w-full max-w-sm mx-auto"
    >
      <div className="flex flex-row gap-3 w-full">
        <label htmlFor="guest-name" className="sr-only">{s.namePlaceholder}</label>
        <input
          id="guest-name"
          type="text"
          name="name"
          autoComplete="given-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder={s.namePlaceholder}
          toolparamdescription="The child's first name"
          className="flex-1 min-w-0 px-4 py-3 rounded-xl border border-[#d2d2d7] focus:outline-none focus:ring-2 focus:ring-[#4F46E5] text-[#1d1d1f] placeholder-[#6e6e73] text-sm bg-white"
        />
        <label htmlFor="guest-age" className="sr-only">{s.agePlaceholder}</label>
        <input
          id="guest-age"
          type="number"
          name="age"
          autoComplete="off"
          inputMode="numeric"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
          min={6}
          max={17}
          placeholder={s.agePlaceholder}
          toolparamdescription="The child's age in years (6 to 17)"
          className="w-24 flex-shrink-0 px-4 py-3 rounded-xl border border-[#d2d2d7] focus:outline-none focus:ring-2 focus:ring-[#4F46E5] text-[#1d1d1f] placeholder-[#6e6e73] text-sm bg-white"
        />
      </div>
      {error && <p className="text-xs text-red-500 text-center">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#4F46E5] hover:bg-indigo-700 text-white font-bold text-base px-8 py-4 rounded-xl transition-colors shadow-lg shadow-indigo-200 disabled:opacity-60"
      >
        {loading ? s.loadingLabel : s.submitLabel}
      </button>
      <p className="text-xs text-[#6e6e73] text-center">{s.disclaimer}</p>
      {s.englishVersion && (
        <Link href="/academic-assessment" className="text-xs text-[#4F46E5] hover:underline">{s.englishVersion}</Link>
      )}
    </form>
  )
}
