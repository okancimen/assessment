import Anthropic from '@anthropic-ai/sdk'
import { alertAiCredit, creditProblem } from './credit-alert'

/**
 * The one Claude client for the whole site. Every response passes through here,
 * so a refusal for lack of credit is noticed even where the caller hides errors
 * (prefetch, summaries).
 */
export const anthropic = new Anthropic({
  fetch: async (url, init) => {
    const res = await fetch(url, init)
    if (!res.ok) {
      const problem = creditProblem(res.status, await res.clone().text().catch(() => ''))
      // Not awaited: the visitor shouldn't wait for our email.
      if (problem) void alertAiCredit(problem)
    }
    return res
  },
})
