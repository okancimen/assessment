import 'server-only'
import { redirect } from 'next/navigation'
import type { SupabaseClient, User } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/server'
import { isAdminEmail } from '@/lib/admin'

/** For pages: sends anyone who is not an admin elsewhere. */
export async function requireAdminPage(): Promise<User> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')
  if (!isAdminEmail(user.email)) redirect('/dashboard')
  return user
}

/** For API routes: the signed-in admin, or null. */
export async function getAdminUser(): Promise<User | null> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  return user && isAdminEmail(user.email) ? user : null
}

/** Records an admin action. A logging problem never undoes the action itself. */
export async function logAdminAction(
  db: SupabaseClient,
  admin: User,
  action: string,
  targetType: string,
  targetId: string,
  details: Record<string, unknown> = {},
) {
  const { error } = await db.from('admin_audit_log').insert({
    admin_id: admin.id, admin_email: admin.email, action, target_type: targetType, target_id: targetId, details,
  })
  if (error) console.error('[admin/audit]', action, targetType, targetId, error.message)
}
