import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// Edit the text in content/llms.txt. It is not in public/ because the web server
// would then also hand it out on eduentry.ai, which has its own version.
export const dynamic = 'force-static'

export function GET() {
  const body = readFileSync(join(process.cwd(), 'content/llms.txt'), 'utf8')
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
