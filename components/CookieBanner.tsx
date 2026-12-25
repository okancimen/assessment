'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { ASK_FIRST, CONSENT_OPEN_EVENT, readConsent, subscribeConsent, writeConsent, type Consent } from '@/lib/consent'

const TEXT = {
  en: { label: 'Cookie choices', body: 'May we use analytics cookies? Google Analytics and Microsoft Clarity show us how the site is used. The site works the same if you say no.', accept: 'Accept', reject: 'Reject', more: 'Privacy policy' },
  tr: { label: 'Çerez tercihleri', body: 'Analiz çerezlerini kullanabilir miyiz? Google Analytics ve Microsoft Clarity, sitenin nasıl kullanıldığını görmemizi sağlar. Reddetseniz de site aynı şekilde çalışır.', accept: 'Kabul et', reject: 'Reddet', more: 'Gizlilik politikası (İngilizce)' },
  es: { label: 'Opciones de cookies', body: '¿Podemos usar cookies de análisis? Google Analytics y Microsoft Clarity nos muestran cómo se usa el sitio. Si dices que no, el sitio funciona igual.', accept: 'Aceptar', reject: 'Rechazar', more: 'Política de privacidad (en inglés)' },
  fr: { label: 'Choix des cookies', body: 'Pouvons-nous utiliser des cookies de mesure d’audience ? Google Analytics et Microsoft Clarity nous montrent comment le site est utilisé. Le site fonctionne de la même façon si vous refusez.', accept: 'Accepter', reject: 'Refuser', more: 'Politique de confidentialité (en anglais)' },
  ar: { label: 'خيارات ملفات الارتباط', body: 'هل تسمح لنا باستخدام ملفات ارتباط التحليلات؟ يوضح لنا Google Analytics وMicrosoft Clarity كيفية استخدام الموقع. سيعمل الموقع بالطريقة نفسها إذا رفضت.', accept: 'قبول', reject: 'رفض', more: 'سياسة الخصوصية (بالإنجليزية)' },
  ru: { label: 'Настройки cookie', body: 'Можно ли использовать аналитические cookie? Google Analytics и Microsoft Clarity показывают нам, как используется сайт. Если вы откажетесь, сайт будет работать так же.', accept: 'Принять', reject: 'Отклонить', more: 'Политика конфиденциальности (на английском)' },
  zh: { label: 'Cookie 选项', body: '我们可以使用分析类 Cookie 吗？Google Analytics 和 Microsoft Clarity 帮助我们了解网站的使用情况。如果您拒绝，网站仍可照常使用。', accept: '接受', reject: '拒绝', more: '隐私政策（英文）' },
} as const

type Lang = keyof typeof TEXT

function detectLang(pathname: string): Lang {
  const segment = pathname.split('/')[1]
  if (segment in TEXT) return segment as Lang
  // The tests and reports have no language in the address, so use the language picker's choice.
  if (/^\/(assessment|results|strengths|children|dashboard)(\/|$)/.test(pathname)) {
    const cookie = document.cookie.match(/(?:^|; )lang_pref=([a-z]{2})/)?.[1]
    if (cookie && cookie in TEXT) return cookie as Lang
  }
  return 'en'
}

export default function CookieBanner() {
  const pathname = usePathname()
  // 'server' until the browser takes over, so the banner is never in the cached HTML.
  const consent = useSyncExternalStore<Consent | 'server'>(subscribeConsent, readConsent, () => 'server')
  const [reopened, setReopened] = useState(false)

  useEffect(() => {
    const open = () => setReopened(true)
    window.addEventListener(CONSENT_OPEN_EVENT, open)
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, open)
  }, [])

  const ask = ASK_FIRST && consent === null
  if (consent === 'server' || (!ask && !reopened)) return null

  const lang = detectLang(pathname)
  const t = TEXT[lang]
  const choose = (value: 'granted' | 'denied') => { setReopened(false); writeConsent(value) }
  const button = 'flex-1 sm:flex-none min-h-11 px-5 rounded-lg bg-white text-[#1d1d1f] text-sm font-semibold hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

  return (
    <section
      aria-label={t.label}
      lang={lang}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="fixed inset-x-0 bottom-0 z-[100] print:hidden bg-[#1d1d1f] text-white border-t border-white/15 px-4 sm:px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
        <p className="text-sm leading-relaxed text-white/85 flex-1">
          {t.body}{' '}
          <a href="/privacy" className="underline underline-offset-2 text-white">{t.more}</a>
        </p>
        <div className="flex gap-3 flex-shrink-0">
          <button type="button" className={button} onClick={() => choose('denied')}>{t.reject}</button>
          <button type="button" className={button} onClick={() => choose('granted')}>{t.accept}</button>
        </div>
      </div>
    </section>
  )
}
