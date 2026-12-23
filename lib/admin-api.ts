import 'server-only'
import { NextResponse } from 'next/server'
import type { SupabaseClient, User } from '@supabase/supabase-js'
import { getAdminUser } from '@/lib/admin-auth'
import { createAdminClient } from '@/lib/supabase/admin'

export function apiError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status })
}

const UUID_RE = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i
export function isUuid(v: unknown): v is string {
  return typeof v === 'string' && UUID_RE.test(v)
}

/** Runs an admin API handler: 403 for everyone else, 500 with a message if it throws. */
export async function withAdmin(handler: (ctx: { admin: User; db: SupabaseClient }) => Promise<Response>): Promise<Response> {
  try {
    const admin = await getAdminUser()
    if (!admin) return apiError('Forbidden', 403)
    return await handler({ admin, db: createAdminClient() })
  } catch (err) {
    console.error('[api/admin]', err)
    return apiError(err instanceof Error ? err.message : 'Something went wrong', 500)
  }
}
