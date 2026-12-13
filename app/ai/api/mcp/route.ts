import { type NextRequest } from 'next/server'
import { INSIGHT_POSTS } from '@/app/ai/insights/content'

const SERVER_INFO = { name: 'Eduentry.ai', version: '1.0' }
const PROTOCOL_VERSION = '2024-11-05'

const TRACKS = [
  {
    id: 'tech',
    name: 'Technology',
    url: 'https://eduentry.ai/tech',
    description: 'For students interested in software, IT, cybersecurity, UX, or data engineering internships.',
    domainTopics: [
      'Algorithm & Computational Thinking', 'Data Types & Variables', 'Loops & Conditionals',
      'Debugging & Error Analysis', 'Software Development Lifecycle', 'Cybersecurity Fundamentals',
      'Networking Basics', 'UX & Interface Design', 'Technology Tool Selection', 'Tech Ethics & Digital Citizenship',
    ],
    sampleRoles: ['Junior Software Developer', 'IT Support Analyst', 'Cybersecurity Analyst', 'UX/UI Designer', 'Data Engineer'],
  },
  {
    id: 'business',
    name: 'Business',
    url: 'https://eduentry.ai/business',
    description: 'For students interested in finance, strategy, operations, or management internships.',
    domainTopics: [
      'Market Analysis', 'Financial Literacy', 'Business Case Reasoning', 'SWOT & Competitive Analysis',
      'Customer & Stakeholder Thinking', 'Operations & Process Thinking', 'Business Strategy',
      'Negotiation & Influence', 'Ethics & Corporate Responsibility', 'Entrepreneurial Thinking',
    ],
    sampleRoles: ['Business Analyst', 'Junior Financial Analyst', 'Operations Coordinator', 'Strategy Analyst', 'HR Administrator'],
  },
  {
    id: 'data-analytics',
    name: 'Data Analytics',
    url: 'https://eduentry.ai/data-analytics',
    description: 'For students interested in data, statistics, SQL, and insight generation internships.',
    domainTopics: [
      'Chart & Graph Reading', 'Descriptive Statistics', 'Data Quality & Errors', 'SQL & Querying Logic',
      'Correlation vs Causation', 'A/B Testing Concepts', 'Business Metric Interpretation',
      'Data Storytelling', 'Predictive Thinking', 'Data Ethics & Privacy',
    ],
    sampleRoles: ['Junior Data Analyst', 'Business Intelligence Analyst', 'Data Quality Analyst', 'Reporting Analyst'],
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    url: 'https://eduentry.ai/digital-marketing',
    description: 'For students interested in SEO, social media, content, and campaign internships.',
    domainTopics: [
      'SEO Fundamentals', 'Social Media Strategy', 'Content Marketing', 'Paid Advertising (PPC)',
      'Email Marketing', 'Analytics & Conversion', 'Brand Positioning',
      'Influencer & Community Marketing', 'Campaign Planning', 'Marketing Ethics & Compliance',
    ],
    sampleRoles: ['Digital Marketing Assistant', 'Social Media Coordinator', 'SEO Analyst', 'Content Marketing Intern', 'PPC Analyst'],
  },
]

const PHASES = [
  { phase: 'General Aptitude',  questions: 10, measures: 'Verbal reasoning, numerical reasoning, pattern recognition' },
  { phase: 'Domain Knowledge',  questions: 10, measures: 'Track-specific applied knowledge' },
  { phase: 'Workplace Skills',  questions: 8,  measures: 'Situational judgement, communication, teamwork under pressure' },
  { phase: 'Interest Profile',  questions: 6,  measures: 'Track alignment, motivation, learning style, role fit' },
]

async function callTool(name: string, args: Record<string, unknown>): Promise<string> {
  switch (name) {
    case 'list_tracks': {
      const trackId = typeof args.track === 'string' ? args.track : null
      const tracks = trackId ? TRACKS.filter(t => t.id === trackId) : TRACKS
      if (tracks.length === 0) {
        return `No track found with id "${trackId}". Available: ${TRACKS.map(t => t.id).join(', ')}`
      }
      return JSON.stringify({
        assessment: { totalQuestions: 34, duration: '~20 minutes', phases: PHASES },
        tracks: tracks.map(({ id, name, url, description, domainTopics, sampleRoles }) => ({
          id, name, url, description, domainTopics, sampleRoles,
        })),
      }, null, 2)
    }

    case 'list_insights': {
      const tag = typeof args.tag === 'string' ? args.tag.toLowerCase() : null
      const posts = tag
        ? INSIGHT_POSTS.filter(p => p.tag.toLowerCase().includes(tag) || p.title.toLowerCase().includes(tag))
        : INSIGHT_POSTS
      return JSON.stringify(
        posts.map(p => ({
          slug: p.slug,
          url: `https://eduentry.ai/insights/${p.slug}`,
          title: p.title,
          description: p.description,
          tag: p.tag,
          readTime: p.readTime,
        })),
        null, 2,
      )
    }

    case 'explain_readiness_score': {
      const raw = args.score
      const score = typeof raw === 'number' ? raw : Number(raw)
      if (isNaN(score) || score < 0 || score > 100) {
        return 'Score must be a number between 0 and 100. Eduentry.ai internship readiness scores are percentages.'
      }
      let band: string, advice: string
      if (score >= 85) {
        band = 'High Readiness'
        advice = 'Strong preparation across all four phases. Ready to apply for structured internship placements.'
      } else if (score >= 65) {
        band = 'Developing Readiness'
        advice = 'Solid foundation with specific gaps. Review domain knowledge and workplace skills sections before applying.'
      } else if (score >= 45) {
        band = 'Early Stage'
        advice = 'Key gaps in aptitude or domain knowledge. Focus on the specific phase with the lowest sub-score.'
      } else {
        band = 'Foundation Building'
        advice = 'Start with domain knowledge resources for your chosen track before applying for competitive placements.'
      }
      return JSON.stringify({ score, band, advice, reportUrl: 'https://eduentry.ai' }, null, 2)
    }

    default:
      return `Unknown tool: ${name}`
  }
}

const TOOLS = [
  {
    name: 'list_tracks',
    description: 'List the four Eduentry.ai internship readiness tracks (Technology, Business, Data Analytics, Digital Marketing) with domain topics, sample roles, and 34-question assessment phase breakdown. Optionally retrieve a single track by id.',
    inputSchema: {
      type: 'object',
      properties: {
        track: { type: 'string', description: 'Optional track id: tech, business, data-analytics, digital-marketing' },
      },
    },
  },
  {
    name: 'list_insights',
    description: 'List Eduentry.ai insight articles about internships and work experience for high school and university students. Optionally filter by tag keyword.',
    inputSchema: {
      type: 'object',
      properties: {
        tag: { type: 'string', description: 'Optional filter: "university fellowship", "high school", "data analytics", etc.' },
      },
    },
  },
  {
    name: 'explain_readiness_score',
    description: 'Explain what an Eduentry.ai internship readiness score (0–100) means — performance band, placement readiness, and next steps.',
    inputSchema: {
      type: 'object',
      properties: {
        score: { type: 'number', description: 'Readiness score as a percentage (0–100)' },
      },
      required: ['score'],
    },
  },
]

async function handleMessage(msg: Record<string, unknown>): Promise<Record<string, unknown> | null> {
  const { id, method, params } = msg as { id?: unknown; method: string; params?: Record<string, unknown> }
  if (id === undefined) return null

  switch (method) {
    case 'initialize':
      return {
        jsonrpc: '2.0', id,
        result: { protocolVersion: PROTOCOL_VERSION, capabilities: { tools: {} }, serverInfo: SERVER_INFO },
      }
    case 'ping':
      return { jsonrpc: '2.0', id, result: {} }
    case 'tools/list':
      return { jsonrpc: '2.0', id, result: { tools: TOOLS } }
    case 'tools/call': {
      const { name, arguments: toolArgs = {} } = (params ?? {}) as { name: string; arguments?: Record<string, unknown> }
      const text = await callTool(name, toolArgs)
      return { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text }] } }
    }
    default:
      return { jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found' } }
  }
}

function toSSE(data: unknown): string {
  return `data: ${JSON.stringify(data)}\n\n`
}

export async function POST(request: NextRequest) {
  let body: unknown
  try { body = await request.json() } catch {
    return Response.json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, { status: 400 })
  }

  const acceptSSE = request.headers.get('accept')?.includes('text/event-stream') ?? false
  const messages = Array.isArray(body) ? body : [body]
  const responses = (
    await Promise.all(messages.map(m => handleMessage(m as Record<string, unknown>)))
  ).filter(Boolean) as Record<string, unknown>[]
  const single = !Array.isArray(body)
  const payload = single ? (responses[0] ?? null) : responses

  if (acceptSSE) {
    const encoder = new TextEncoder()
    const stream = new ReadableStream({
      start(controller) {
        if (payload !== null) {
          const items = Array.isArray(payload) ? payload : [payload]
          for (const item of items) controller.enqueue(encoder.encode(toSSE(item)))
        }
        controller.close()
      },
    })
    return new Response(stream, {
      headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', Connection: 'keep-alive' },
    })
  }

  if (payload === null) return new Response(null, { status: 202 })
  return Response.json(payload)
}

export async function GET() {
  const stream = new ReadableStream({ start(c) { c.close() } })
  return new Response(stream, { headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform' } })
}

export async function DELETE() {
  return new Response(null, { status: 200 })
}
