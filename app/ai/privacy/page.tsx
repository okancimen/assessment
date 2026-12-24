import { permanentRedirect } from 'next/navigation'

// Both sites share one policy, at /privacy.
export default function PrivacyRedirect() {
  permanentRedirect('/privacy')
}
