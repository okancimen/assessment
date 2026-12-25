import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'
import { listCandidates } from '@/lib/admin-candidates'

export interface AttentionItem { text: string; href: string; link: string }

/** Things an admin should act on now. */
export async function loadAttention(db: SupabaseClient): Promise<AttentionItem[]> {
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  const [everyone, alerts] = await Promise.all([
    listCandidates(db),
    db.from('cron_logs').select('created_at').eq('job', 'ai_credit_alert').gte('created_at', weekAgo).limit(1),
  ])
  if (alerts.error) console.error('[admin/attention] cron_logs', alerts.error.message)

  const open = everyone.filter((c) => !c.isTest && c.stage !== 'declined')
  const undecided = open.filter((c) => c.status === 'completed' && c.stage === 'new').length
  const parents = open.filter((c) => c.status === 'completed' && (c.parent === 'waiting' || c.parent === 'missing')).length
  const people = (n: number) => `${n} ${n === 1 ? 'candidate' : 'candidates'}`

  const items: AttentionItem[] = []
  if (alerts.data?.length) {
    items.push({ text: 'AI credit or the spending limit ran out in the last 7 days. Check that tests are working.', href: '/admin/history', link: 'See history' })
  }
  if (undecided) {
    items.push({ text: `${people(undecided)} finished the test and ${undecided === 1 ? 'has' : 'have'} no decision yet.`, href: '/admin/internship?status=completed&stage=new', link: 'Review' })
  }
  if (parents) {
    items.push({ text: `${people(parents)} under 18 finished the test without a parent's agreement.`, href: '/admin/internship?status=completed&parent=needed', link: 'See who' })
  }
  return items
}
