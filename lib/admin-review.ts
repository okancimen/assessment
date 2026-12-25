// Where a candidate stands. Shared by admin server and client code.

export const STAGES = ['new', 'shortlisted', 'offered', 'confirmed', 'declined'] as const
export type Stage = (typeof STAGES)[number]

export const STAGE_LABELS: Record<Stage, string> = {
  new: 'Not decided',
  shortlisted: 'Shortlisted',
  offered: 'Place offered',
  confirmed: 'Place confirmed',
  declined: 'Declined',
}

export const STAGE_STYLES: Record<Stage, string> = {
  new: 'bg-slate-100 text-slate-600',
  shortlisted: 'bg-blue-50 text-blue-700',
  offered: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-emerald-100 text-emerald-700',
  declined: 'bg-red-50 text-red-700',
}

export const NOTE_MAX = 5000

export function toStage(value: unknown): Stage {
  return STAGES.find((s) => s === value) ?? 'new'
}

/** Whether the parent of an applicant under 18 has agreed. */
export type ParentStatus = 'agreed' | 'waiting' | 'missing' | 'not_needed' | 'unknown'

export const PARENT_LABELS: Record<ParentStatus, string> = {
  agreed: 'Agreed',
  waiting: 'Waiting',
  missing: 'No record',
  not_needed: '18 or over',
  unknown: 'Age unknown',
}

export function parentStatus(age: number | null, record: { confirmed_at: string | null } | undefined): ParentStatus {
  if (record) return record.confirmed_at ? 'agreed' : 'waiting'
  if (age === null) return 'unknown'
  return age < 18 ? 'missing' : 'not_needed'
}
