import { NextResponse } from 'next/server'
import type { SupabaseClient } from '@supabase/supabase-js'
import { apiError, isUuid, withAdmin } from '@/lib/admin-api'
import { logAdminAction } from '@/lib/admin-auth'
import { isAdminEmail } from '@/lib/admin'

/** Removes the user's CVs, which are stored under their id. Returns a message if that failed. */
async function deleteCvFiles(db: SupabaseClient, userId: string): Promise<string | null> {
  for (const bucket of ['internship-cvs', 'fellowship-cvs']) {
    const { data, error } = await db.storage.from(bucket).list(userId, { limit: 1000 })
    if (error) return `${bucket}: ${error.message}`
    if (!data.length) continue
    const { error: removeError } = await db.storage.from(bucket).remove(data.map((f) => `${userId}/${f.name}`))
    if (removeError) return `${bucket}: ${removeError.message}`
  }
  return null
}

export async function DELETE(req: Request) {
  return withAdmin(async ({ admin, db }) => {
    const { userId, confirmEmail } = await req.json()
    if (!isUuid(userId)) return apiError('Missing userId', 400)
    if (userId === admin.id) return apiError('You cannot delete your own account here.', 400)

    const { data: target, error: findError } = await db.auth.admin.getUserById(userId)
    if (findError || !target.user) return apiError('User not found', 404)

    const email = target.user.email ?? ''
    if (isAdminEmail(email)) return apiError('Admin accounts cannot be deleted here.', 400)
    if (typeof confirmEmail !== 'string' || confirmEmail.trim().toLowerCase() !== email.toLowerCase()) {
      return apiError('The email you typed does not match this user.', 400)
    }

    // These two links have no ON DELETE rule and would block the deletion.
    // A self-registered student has no parent, so their record goes; a child with a parent only loses the link.
    const steps = [
      await db.from('children').delete().eq('student_user_id', userId).is('parent_id', null),
      await db.from('children').update({ student_user_id: null }).eq('student_user_id', userId),
      await db.from('cohorts').update({ created_by: null }).eq('created_by', userId),
    ]
    const failed = steps.find((s) => s.error)
    if (failed?.error) return apiError(failed.error.message, 500)

    const { error } = await db.auth.admin.deleteUser(userId)
    if (error) return apiError(error.message, 500)

    const cvProblem = await deleteCvFiles(db, userId)
    await logAdminAction(db, admin, 'delete', 'user', userId, cvProblem ? { cv_cleanup_failed: cvProblem } : {})

    return NextResponse.json({
      success: true,
      warning: cvProblem ? `The account was deleted, but a CV file may remain in storage (${cvProblem}).` : null,
    })
  })
}
