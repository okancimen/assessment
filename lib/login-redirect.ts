import { headers } from 'next/headers'
import { assessmentPaths } from '@/lib/assessment-i18n/locales'

/** Sign-in address that brings the person back to `path`. eduentry.ai has one sign-in page, in English. */
export async function loginHref(locale: unknown, path: string): Promise<string> {
  const host = (await headers()).get('host') ?? ''
  const login = /(?:^|\.)eduentry\.ai$/.test(host) ? '/auth/login' : assessmentPaths(locale).login
  return `${login}?redirect=${encodeURIComponent(path)}`
}
