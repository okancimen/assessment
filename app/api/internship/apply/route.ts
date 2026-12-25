import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getInternshipSubjects, INTERNSHIP_TRACK_LABELS, INTERNSHIP_TRACKS, InternshipTrack } from '@/types'
import { FORMS } from '@/lib/internship-i18n/forms'
import { getAdminEmails } from '@/lib/admin'
import { sendInternshipAdminAlertEmail, sendInternshipConfirmationEmail, sendParentLinkNotificationEmail } from '@/lib/email'
import { createAdminClient } from '@/lib/supabase/admin'
import { readGuardian, saveGuardian } from '@/lib/guardian-server'
import { isMissingLocaleColumn, toAssessmentLocale } from '@/lib/assessment-i18n/locales'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await request.json()
    const {
      full_name,
      date_of_birth,
      school_name,
      year_group,
      personal_statement,
      cv_url,
      track_preferences,
      cohort_id,
    } = body
    const locale = toAssessmentLocale(body.locale)

    if (!full_name || !date_of_birth || !school_name || !year_group || !track_preferences?.length) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    if (!Array.isArray(track_preferences) || !track_preferences.every((t) => INTERNSHIP_TRACKS.includes(t))) {
      return NextResponse.json({ error: 'Invalid track' }, { status: 400 })
    }
    // The CV is a path in the private bucket, and must be in the applicant's own folder.
    if (cv_url && !(typeof cv_url === 'string' && cv_url.startsWith(`${user.id}/`) && !cv_url.includes('..'))) {
      return NextResponse.json({ error: 'Invalid CV' }, { status: 400 })
    }

    const checked = readGuardian(body, date_of_birth, user.email)
    if ('error' in checked) return NextResponse.json({ error: checked.error }, { status: 400 })
    const { guardian } = checked

    const primaryTrack = track_preferences[0] as InternshipTrack

    // Database rules only let a parent write these rows, but a student invited by a parent
    // applies too. Every record used below is looked up by, or created for, the signed-in user.
    const db = createAdminClient()

    // A student who applied before has a record linked to their own login. Look for it first:
    // without a linked parent, that record also names the student as parent_id.
    // A student can have a second record from the university fellowship, so take the oldest.
    const { data: ownRecords, error: ownError } = await db
      .from('children')
      .select('id, parent_id')
      .eq('student_user_id', user.id)
      .order('created_at', { ascending: true })
    if (ownError) return NextResponse.json({ error: ownError.message }, { status: 500 })
    const existingSelf = ownRecords?.find((c) => c.parent_id !== null) ?? null

    // Otherwise, a user who already has children is a parent applying for a child
    const { data: existingChildren } = await db
      .from('children')
      .select('id')
      .eq('parent_id', user.id)
      .limit(1)

    const isParentAccount = !existingSelf && (existingChildren?.length ?? 0) > 0

    let childId: string

    if (isParentAccount) {
      // Parent is creating the application on behalf of child
      const { data: child, error: childError } = await db
        .from('children')
        .insert({ parent_id: user.id, name: full_name, date_of_birth })
        .select()
        .single()
      if (childError) return NextResponse.json({ error: childError.message }, { status: 500 })
      childId = child.id
    } else {
      // Student self-registering — create or find children record linked to their own account
      if (existingSelf) {
        childId = existingSelf.id
      } else {
        // Link the student to their parent if the parent has an account
        let parentId: string | null = null
        if (guardian) {
          const { data: parentUsers } = await db.auth.admin.listUsers()
          const parentUser = parentUsers?.users?.find((u) => u.email?.toLowerCase() === guardian.email.toLowerCase())
          if (parentUser) {
            parentId = parentUser.id
            sendParentLinkNotificationEmail({ to: guardian.email, studentName: full_name }).catch(() => {})
          }
        }

        if (parentId) {
          const { data: child, error: childError } = await db
            .from('children')
            .insert({
              parent_id: parentId,
              name: full_name,
              date_of_birth,
              student_email: user.email,
              student_user_id: user.id,
            })
            .select()
            .single()
          if (childError) return NextResponse.json({ error: childError.message }, { status: 500 })
          childId = child.id
        } else {
          // Standalone student — create with own ID as parent placeholder
          const { data: child, error: childError } = await db
            .from('children')
            .insert({
              parent_id: user.id,
              name: full_name,
              date_of_birth,
              student_email: user.email,
              student_user_id: user.id,
            })
            .select()
            .single()
          if (childError) return NextResponse.json({ error: childError.message }, { status: 500 })
          childId = child.id
        }
      }
    }

    // Check for existing active internship assessment for this child
    const { data: existing } = await db
      .from('assessments')
      .select('id, status, retake_unlocked')
      .eq('child_id', childId)
      .eq('assessment_type', 'internship')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (existing && existing.status !== 'completed' && !existing.retake_unlocked) {
      return NextResponse.json({ error: 'An active internship assessment already exists', assessment_id: existing.id }, { status: 409 })
    }

    // Create assessment
    const row = { child_id: childId, status: 'pending', assessment_type: 'internship' }
    const insert = (values: object) => db.from('assessments').insert(values).select().single()
    let { data: assessment, error: assessmentError } = await insert({ ...row, locale })
    if (isMissingLocaleColumn(assessmentError)) {
      console.error('[internship/apply] assessments.locale is missing: run supabase/migration_assessment_locale.sql. Starting in English.')
      ;({ data: assessment, error: assessmentError } = await insert(row))
    }

    if (assessmentError || !assessment) return NextResponse.json({ error: assessmentError?.message ?? 'Not saved' }, { status: 500 })

    // Create assessment session
    const subjects = getInternshipSubjects(primaryTrack)
    await db.from('assessment_sessions').insert({
      assessment_id: assessment.id,
      current_subject: subjects[0],
      subject_index: 0,
      question_index: 0,
      difficulty_level: 5,
      subject_scores: {},
      completed_subjects: [],
    })

    // Create internship profile
    const { error: profileError } = await db.from('internship_profiles').insert({
      assessment_id: assessment.id,
      child_id: childId,
      school_name,
      year_group,
      personal_statement: personal_statement ?? null,
      cv_url: cv_url ?? null,
      track_preferences,
      cohort_id: cohort_id ?? null,
    })

    if (profileError) return NextResponse.json({ error: profileError.message }, { status: 500 })

    if (guardian) await saveGuardian(db, { assessmentId: assessment.id, studentName: full_name, guardian, locale })

    // Confirmation email (fire-and-forget)
    if (user.email) {
      sendInternshipConfirmationEmail({
        kind: 'school',
        to: user.email,
        name: full_name,
        track: FORMS[locale].school.trackNames[primaryTrack],
        locale,
      }).catch((err) => console.error('[internship/apply] confirmation not sent', err instanceof Error ? err.message : err))
    }
    void sendInternshipAdminAlertEmail({
      adminEmails: getAdminEmails(), event: 'applied', kind: 'school', applicantName: full_name, school: school_name,
      track: INTERNSHIP_TRACK_LABELS[primaryTrack], assessmentId: assessment.id, needsParent: !!guardian,
    })

    return NextResponse.json({ assessment_id: assessment.id })
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[internship/apply]', message)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
