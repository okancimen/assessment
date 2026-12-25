import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { getAdminEmails } from '@/lib/admin'
import { sendInternshipAdminAlertEmail, sendInternshipConfirmationEmail } from '@/lib/email'
import { FORMS } from '@/lib/internship-i18n/forms'
import { readGuardian, saveGuardian } from '@/lib/guardian-server'
import { isMissingLocaleColumn, toAssessmentLocale } from '@/lib/assessment-i18n/locales'
import { getInternshipSubjects, INTERNSHIP_TRACK_LABELS, INTERNSHIP_TRACKS, InternshipTrack } from '@/types'

// The database stores the English names. Pages opened before the forms were merged may send Turkish ones.
const YEAR_GROUPS: Record<string, string> = {
  'Year 1': 'Year 1', 'Year 2': 'Year 2', 'Placement Year': 'Placement Year', 'Final Year': 'Final Year',
  '1. Yıl': 'Year 1', '2. Yıl': 'Year 2', 'Staj Yılı': 'Placement Year', 'Son Yıl': 'Final Year',
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await request.json()
    const {
      full_name,
      date_of_birth,
      university_name,
      year_group,
      track_preference,
      personal_statement,
      cv_url,
    } = body
    const locale = toAssessmentLocale(body.locale)

    if (!full_name || !university_name || !year_group || !track_preference) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    if (!INTERNSHIP_TRACKS.includes(track_preference)) {
      return NextResponse.json({ error: 'Invalid track' }, { status: 400 })
    }
    const yearGroup = YEAR_GROUPS[year_group]
    if (!yearGroup) return NextResponse.json({ error: 'Invalid year group' }, { status: 400 })

    const checked = readGuardian(body, date_of_birth, user.email)
    if ('error' in checked) return NextResponse.json({ error: checked.error }, { status: 400 })

    // The CV is a path in the private bucket, and must be in the student's own folder.
    const cvPath = typeof cv_url === 'string' && cv_url ? cv_url : null
    if (cvPath && !(cvPath.startsWith(`${user.id}/`) && /^[^/]+\/\d+\.pdf$/.test(cvPath))) {
      return NextResponse.json({ error: 'Invalid CV' }, { status: 400 })
    }

    const primaryTrack = track_preference as InternshipTrack
    const db = createAdminClient()

    // University students self-register — find or create their own child record
    const { data: existingSelf } = await db
      .from('children')
      .select('id')
      .eq('student_user_id', user.id)
      .is('parent_id', null)
      .maybeSingle()

    let childId: string

    if (existingSelf) {
      childId = existingSelf.id
      await db.from('children').update({ date_of_birth }).eq('id', childId)
    } else {
      const { data: child, error: childError } = await db
        .from('children')
        .insert({
          name: full_name,
          date_of_birth,
          student_user_id: user.id,
          student_email: user.email,
        })
        .select()
        .single()
      if (childError) return NextResponse.json({ error: childError.message }, { status: 500 })
      childId = child.id
    }

    // Check for existing active university assessment
    const { data: existing, error: existingError } = await db
      .from('assessments')
      .select('id')
      .eq('child_id', childId)
      .eq('assessment_type', 'internship_university')
      .in('status', ['pending', 'in_progress'])
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()
    if (existingError) return NextResponse.json({ error: existingError.message }, { status: 500 })

    if (existing) {
      return NextResponse.json({ assessment_id: existing.id })
    }

    const row = { child_id: childId, assessment_type: 'internship_university', status: 'pending' }
    const insert = (values: object) => db.from('assessments').insert(values).select('id').single()
    let { data: assessment, error: assessmentError } = await insert({ ...row, locale })
    if (isMissingLocaleColumn(assessmentError)) {
      console.error('[work-experience/apply] assessments.locale is missing: run supabase/migration_assessment_locale.sql. Starting in English.')
      ;({ data: assessment, error: assessmentError } = await insert(row))
    }

    if (assessmentError || !assessment) return NextResponse.json({ error: assessmentError?.message ?? 'Not saved' }, { status: 500 })

    const { error: profileError } = await db
      .from('university_profiles')
      .insert({
        assessment_id: assessment.id,
        child_id: childId,
        university_name,
        year_group: yearGroup,
        track_preference: primaryTrack,
        personal_statement: personal_statement || null,
        cv_url: cvPath,
      })

    const { error: sessionError } = profileError ? { error: null } : await db
      .from('assessment_sessions')
      .insert({
        assessment_id: assessment.id,
        current_subject: getInternshipSubjects(primaryTrack)[0],
        subject_index: 0,
        question_index: 0,
        difficulty_level: 5,
        subject_scores: {},
        completed_subjects: [],
      })

    const setupError = profileError ?? sessionError
    if (setupError) {
      // Without both rows the assessment cannot be taken, so remove it and let the student try again.
      await db.from('assessments').delete().eq('id', assessment.id)
      console.error('[work-experience/apply]', setupError.message)
      return NextResponse.json({ error: 'We could not save your application. Please try again.' }, { status: 500 })
    }

    if (checked.guardian) {
      await saveGuardian(db, { assessmentId: assessment.id, studentName: full_name, guardian: checked.guardian, locale })
    }

    // Emails never hold up or undo the application.
    if (user.email) {
      sendInternshipConfirmationEmail({
        kind: 'university', to: user.email, name: full_name, track: FORMS[locale].fellowship.tracks[primaryTrack], locale,
      }).catch((err) => console.error('[work-experience/apply] confirmation not sent', err instanceof Error ? err.message : err))
    }
    void sendInternshipAdminAlertEmail({
      adminEmails: getAdminEmails(), event: 'applied', kind: 'university', applicantName: full_name, school: university_name,
      track: INTERNSHIP_TRACK_LABELS[primaryTrack], assessmentId: assessment.id, needsParent: !!checked.guardian,
    })

    return NextResponse.json({ assessment_id: assessment.id })
  } catch (err) {
    console.error('[work-experience/apply]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
