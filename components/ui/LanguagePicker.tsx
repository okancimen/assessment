'use client'

import { useState, useRef, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { detectLocale, pathInLocale } from '@/app/ai/_lib/paths'
import type { AssessmentLocale } from '@/lib/assessment-i18n/locales'

const LANGUAGES: { code: AssessmentLocale; label: string; flag: string }[] = [
  { code: 'en', label: 'English',  flag: '🇬🇧' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'es', label: 'Español',  flag: '🇪🇸' },
  { code: 'tr', label: 'Türkçe',   flag: '🇹🇷' },
  { code: 'ar', label: 'العربية',  flag: '🇸🇦' },
  { code: 'ru', label: 'Русский',  flag: '🇷🇺' },
  { code: 'zh', label: '中文',     flag: '🇨🇳' },
]

export default function LanguagePicker() {
  const pathname = usePathname()
  const current = detectLocale(pathname)
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const active = LANGUAGES.find(l => l.code === current) ?? LANGUAGES[0]

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 text-xs text-white/70 hover:text-white transition-colors select-none"
        aria-label="Select language"
      >
        <span>{active.flag}</span>
        <span className="font-medium">{active.code.toUpperCase()}</span>
        <svg
          className={`w-2 h-2 mt-px transition-transform ${open ? 'rotate-180' : ''}`}
          viewBox="0 0 8 5" fill="currentColor" aria-hidden="true"
        >
          <path d="M0 0l4 5 4-5z" />
        </svg>
      </button>

      {open && (
        <div className="absolute top-full right-0 pt-3 z-50">
          <div className="bg-[#111] rounded-2xl border border-white/[0.08] shadow-xl shadow-black/50 p-1.5 w-40">
            {LANGUAGES.map(({ code, label, flag }) => (
              <a
                key={code}
                href={pathInLocale(pathname, code)}
                hrefLang={code}
                onClick={() => {
                  document.cookie = `lang_pref=${code}; path=/; max-age=31536000; SameSite=Lax`
                  setOpen(false)
                }}
                className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/[0.06] transition-colors"
              >
                <span className="flex items-center gap-2">
                  <span className="text-base">{flag}</span>
                  <span className="text-xs text-white/70">{label}</span>
                </span>
                {code === current && (
                  <svg className="w-3 h-3 text-[#818CF8]" viewBox="0 0 12 10" fill="currentColor">
                    <path d="M1 5l3.5 3.5L11 1" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
