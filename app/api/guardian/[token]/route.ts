import { createAdminClient } from '@/lib/supabase/admin'
import { isUuid } from '@/lib/admin-api'

/** A parent agrees. The first time is kept if they click again. */
export async function POST(_request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  if (!isUuid(token)) return new Response('Not found', { status: 404 })

  const { error } = await createAdminClient()
    .from('guardian_consents')
    .update({ confirmed_at: new Date().toISOString() })
    .eq('token', token)
    .is('confirmed_at', null)
  if (error) console.error('[guardian] agreement not saved', error.message)

  // A relative address, because behind Plesk the server does not know its public name.
  return new Response(null, { status: 303, headers: { Location: `/guardian/${token}${error ? '?error=1' : ''}` } })
}
