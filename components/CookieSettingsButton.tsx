'use client'

import { CONSENT_OPEN_EVENT } from '@/lib/consent'

export default function CookieSettingsButton({ label = 'Cookie settings', className }: { label?: string; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}>
      {label}
    </button>
  )
}
