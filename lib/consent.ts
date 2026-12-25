/** Analytics consent, shared by the cookie banner and the "Cookie settings" links. */
export const CONSENT_KEY = 'analytics_consent'
export const CONSENT_OPEN_EVENT = 'eduentry:open-cookie-settings'
export const CONSENT_CHANGE_EVENT = 'eduentry:consent-change'

/**
 * true: show the cookie banner and load analytics only after "Accept".
 * false: no banner; analytics runs unless the visitor said no in "Cookie settings".
 * When changing this, also update the analytics wording in app/privacy/page.tsx.
 */
export const ASK_FIRST = false

export type Consent = 'granted' | 'denied' | null

/** Whether analytics may run for this choice. */
export function analyticsAllowed(consent: Consent) {
  return consent === 'granted' || (consent === null && !ASK_FIRST)
}

// Keeps the choice for this visit when the browser blocks storage.
let memory: Consent = null

export function readConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY)
    return v === 'granted' || v === 'denied' ? v : memory
  } catch {
    // A refusal could not be remembered here, so do not measure without a clear yes.
    return memory ?? (ASK_FIRST ? null : 'denied')
  }
}

function deleteAnalyticsCookies() {
  const parent = `.${location.hostname.split('.').slice(-2).join('.')}`
  for (const part of document.cookie.split(';')) {
    const name = part.split('=')[0].trim()
    if (!/^(_ga|_gid|_gat|_clck|_clsk)/.test(name)) continue
    document.cookie = `${name}=; path=/; max-age=0`
    document.cookie = `${name}=; path=/; domain=${parent}; max-age=0`
  }
}

export function writeConsent(value: 'granted' | 'denied') {
  const wasAllowed = analyticsAllowed(readConsent())
  memory = value
  try { localStorage.setItem(CONSENT_KEY, value) } catch { /* storage blocked */ }
  if (value === 'denied') deleteAnalyticsCookies()
  // Scripts that are already running can only be stopped by loading the page again.
  if (wasAllowed && value === 'denied') { location.reload(); return }
  // Events from before the visitor agreed are never sent.
  if (!wasAllowed && value === 'granted') {
    const w = window as unknown as { dataLayer?: unknown[] }
    if (w.dataLayer) w.dataLayer.length = 0
  }
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT))
}

export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange)
  return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onChange)
}
