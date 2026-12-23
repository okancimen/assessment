declare global {
  interface Window {
    gtag: (...args: unknown[]) => void
  }
}

type GaEventName =
  | 'sign_up'
  | 'login'
  | 'add_child'
  | 'assessment_start'
  | 'assessment_begin'
  | 'assessment_start_screen'
  | 'assessment_ready_click'
  | 'assessment_first_question'
  | 'assessment_complete'
  | 'assessment_subject_complete'
  | 'results_view'
  | 'recommendation_generate'
  | 'print_results'
  | 'cta_click'
  | 'blog_sticky_cta'
  | 'internship_apply'
  | 'get_insights'
  | 'share_results'
  | 'guest_assessment_started'
  | 'guest_results_viewed'
  | 'guest_email_report'
  | 'guest_signup_cta'
  | 'guest_signin_cta'

interface GaEventParams {
  method?: string
  child_id?: string
  assessment_id?: string
  standardized_score?: number
  label?: string
  [key: string]: string | number | boolean | undefined
}

export function trackEvent(name: GaEventName, params?: GaEventParams) {
  if (typeof window === 'undefined') return
  if (typeof window.gtag !== 'function') return
  window.gtag('event', name, params)
}
