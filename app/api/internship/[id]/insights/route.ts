import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { isAdminEmail } from '@/lib/admin'
import { withOverloadRetry } from '@/lib/claude/questions'
import { INTERNSHIP_PHASE_LABELS } from '@/types'
import { LANGUAGE_NAMES, isInLanguage, isTranslated } from '@/lib/claude/language'
import { toAssessmentLocale } from '@/lib/assessment-i18n/locales'
import { anthropic } from '@/lib/claude/client'

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const adminMode = isAdminEmail(user.email)
    const db = adminMode ? createAdminClient() : supabase

    const { data: assessment } = await db
      .from('assessments')
      .select('*, children(parent_id, student_user_id)')
      .eq('id', id)
      .in('assessment_type', ['internship', 'internship_university'])
      .single()

    if (!assessment) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    const child = assessment.children as { parent_id: string; student_user_id: string | null }
    if (!adminMode && child.parent_id !== user.id && child.student_user_id !== user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: result } = await db
      .from('results')
      .select('subject_scores, phase_insights')
      .eq('assessment_id', id)
      .single()

    if (!result) return NextResponse.json({ error: 'Results not found' }, { status: 404 })

    // Idempotent — return cached insights if already generated with all 4 phases
    if (result.phase_insights) {
      const cached = result.phase_insights as Record<string, unknown>
      if (cached.interest) return NextResponse.json({ insights: result.phase_insights })
    }

    const scores = result.subject_scores as {
      aptitude?: number
      domain?: number
      soft_skills?: number
      overall?: number
      tier?: string
      track_fit?: Record<string, number>
    }

    const trackFitSummary = scores.track_fit
      ? Object.entries(scores.track_fit).map(([t, v]) => `${t.replace('_', ' ')}: ${v}%`).join(', ')
      : 'not available'

    const locale = toAssessmentLocale(assessment.locale)

    const prompt = `You are writing personalised phase insight cards for a ${assessment.assessment_type === 'internship_university' ? 'university' : 'high school'} student's internship assessment report.

Overall readiness tier: ${scores.tier ?? 'Developing'}

For each phase below, write exactly 2-3 bullet points: 1-2 strength observations and exactly 1 growth area. Keep each bullet under 20 words. Tone: encouraging, honest, professional. Suitable for both student and parent. You do not know the student's name, so do not use a name or a placeholder.${isTranslated(locale) ? `\nWrite every bullet in ${LANGUAGE_NAMES[locale]}, in natural wording. Keep the JSON keys and titles exactly as shown. Never use straight double quotes inside a bullet.` : ''}

Phases:
- ${INTERNSHIP_PHASE_LABELS.aptitude}: score ${scores.aptitude ?? 0}/100
- ${INTERNSHIP_PHASE_LABELS.domain}: score ${scores.domain ?? 0}/100
- ${INTERNSHIP_PHASE_LABELS.soft_skills}: score ${scores.soft_skills ?? 0}/100
- ${INTERNSHIP_PHASE_LABELS.interest}: track fit — ${trackFitSummary}

Respond with ONLY valid JSON:
{
  "aptitude": { "title": "General Aptitude", "bullets": ["...", "...", "..."] },
  "domain": { "title": "Domain Knowledge", "bullets": ["...", "...", "..."] },
  "soft_skills": { "title": "Workplace Skills", "bullets": ["...", "...", "..."] },
  "interest": { "title": "Interest Profile", "bullets": ["...", "...", "..."] }
}`

    const msg = await withOverloadRetry(() =>
      anthropic.messages.create({
        model: 'claude-sonnet-4-6',
        max_tokens: isTranslated(locale) ? 2000 : 800,
        messages: [{ role: 'user', content: prompt }],
      })
    )

    const raw = msg.content[0].type === 'text' ? msg.content[0].text.trim() : '{}'
    let insights: Record<string, { title: string; bullets: string[] }>
    try {
      const match = raw.match(/\{[\s\S]*\}/)
      insights = JSON.parse(match ? match[0] : '{}')
    } catch {
      insights = {}
    }

    // Not saved when faulty, so that the student can try again
    const complete = ['aptitude', 'domain', 'soft_skills', 'interest'].every((p) => Array.isArray(insights[p]?.bullets) && insights[p].bullets.length > 0)
    if (!complete || !isInLanguage(Object.values(insights).flatMap((i) => i.bullets).join('\n'), locale)) {
      console.error('[internship/insights] faulty reply', msg.stop_reason)
      return NextResponse.json({ error: 'Insights could not be created' }, { status: 502 })
    }

    await db
      .from('results')
      .update({ phase_insights: insights })
      .eq('assessment_id', id)

    return NextResponse.json({ insights })
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[internship/insights]', message)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
