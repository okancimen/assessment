import type { Subject } from '@/types'

export type ScoreBand = 'exceptional' | 'above' | 'average' | 'below'

/** Low to high: needs support, below average, average, above average, exceptional. */
type Five = [string, string, string, string, string]

/**
 * Every string is plain text so a dictionary can be passed from a server page to
 * a client component. {placeholders} are filled with fmt(); **bold** and
 * [label](url) are rendered only where noted.
 */
export interface AssessmentStrings {
  dir: 'ltr' | 'rtl'
  /** For the lang attribute: fonts, screen readers and Turkish capitals (i → İ) depend on it. */
  lang: string
  /** Used when no name was given. */
  yourChild: string
  subjects: Record<Subject, string>
  subjectsShort: Record<Subject, string>
  subjectDescriptions: Record<Subject, string>
  topics: Record<string, string>
  bands: Five
  wellAboveAverage: string
  backToDashboard: string
  createAccount: string
  somethingWrong: string

  start: { title: string; promise: string; cta: string; preparing: string; resumeTitle: string; resumeText: string; resumeCta: string }
  loading: { title: string; first: string; slow: string; adapting: string; calloutTitle: string; calloutText: string; facts: string[] }
  errors: { title: string; tryAgain: string; note: string; network: string; timeout: string; unavailable: string; overloaded: string; unknown: string; back: string; results: string }
  progress: { phase: string; minutesLeft: string; question: string; underOneMinute: string; minutes: string }
  card: { back: string; milestone5: string; milestone10: string; correct: string; incorrect: string }
  banner: { title: string; text: string; emailPlaceholder: string; save: string }
  break: {
    done: string; lastLeg: string; nextUp: string; result: string; top: string; sameAge: string
    focusTitle: string; focusText: string; lastLegNote: string; savedNote: string; registerNote: string
    finishWith: string; continueTo: string; finishLater: string
    saveTitle: string; saveText: string; emailSent: string; orEmail: string; sending: string; emailMe: string
    linkCopied: string; copyLink: string
  }
  /** Full sentences per subject. Languages without them use insightBand + insightTip. */
  insights?: Record<Subject, Record<ScoreBand, string>>
  insightBand: Record<ScoreBand, string>
  insightTip: Record<Subject, string>

  complete: { computing: string; computingText: string; title: string; text: string; saveTitle: string; bullets: string[]; seeResults: string }
  guest: {
    title: string; subtitle: string; overall: string; scale: string; scaleNote: string; subjectScores: string
    topicBreakdown: string; actionPlan: string; actionPlanSample: string[]
    saveTitle: string; stored: string; bullets: string[]; createAccount: string; signIn: string; or: string
    sent: string; emailPlaceholder: string; send: string
    dubaiKicker: string; dubaiTitle: string; dubaiText: string; dubaiCta: string
    strengthsKicker: string; strengthsTitle: string; strengthsText: string; strengthsCta: string
  }
  report: {
    title: string; completed: string; overall: string; curveTitle: string; curveBands: Five; percentile: string
    intlTitle: string; systems: { uk: string; us: string; pisa: string; ib: string }
    intl: Record<'uk' | 'us' | 'pisa' | 'ib', Five>
    footnote: string; subjectScores: string; correctOf: string; topics: string; avgDifficulty: string
    recsTitle: string; recsIntro: string; recsBasis: string; recsButton: string; recsError: string
    guide: string; print: string; aboutTitle: string
    /** Rendered with [label](url) links and **bold**. */
    about: string[]
  }
  /** Start page for signed-in parents. howBullets use **bold**. */
  intro: { title: string; subtitle: string; how: string; howBullets: string[]; subjects: string; start: string }
}
