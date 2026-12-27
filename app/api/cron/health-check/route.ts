import { NextRequest, NextResponse } from 'next/server'
import { runHealthCheck } from '@/lib/health-check'

/** Runs the daily check on demand. Each day it is started by the assessment-reminder job. */
export async function GET(req: NextRequest) {
  const cronSecret = process.env.CRON_SECRET
  const valid = cronSecret && (
    req.headers.get('authorization') === `Bearer ${cronSecret}` ||
    req.nextUrl.searchParams.get('secret') === cronSecret
  )
  if (!valid) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  return NextResponse.json(await runHealthCheck())
}
