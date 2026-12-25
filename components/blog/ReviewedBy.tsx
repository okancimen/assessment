// Pages are checked by our own team. Name a person or a professional title here only when a real,
// named reviewer has agreed to it.

const REVIEWER_PROFILE_URL = 'https://eduentry.com/about#assessment-methodology-team'

export const REVIEWER_SCHEMA = {
  '@type': 'Organization',
  '@id': REVIEWER_PROFILE_URL,
  name: 'Eduentry Assessment Team',
  url: REVIEWER_PROFILE_URL,
  description:
    'The Eduentry team that builds and maintains the assessment and its scoring.',
  knowsAbout: [
    'Item Response Theory',
    '2PL IRT model',
    'Maximum A Posteriori estimation',
    'Adaptive testing calibration',
    'Standardised scoring (mean 100, SD 15)',
    'Educational measurement',
  ],
}

export function ReviewedByStamp({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 text-xs text-gray-500 ${className}`}>
      <svg className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
      <span>Reviewed by <strong className="font-semibold text-gray-700">Eduentry Assessment Team</strong></span>
    </div>
  )
}

export function ReviewedByBox() {
  return (
    <aside className="flex gap-4 items-start border border-emerald-100 rounded-2xl p-6 bg-emerald-50/40">
      <div className="flex-shrink-0 w-14 h-14 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center">
        <svg className="w-7 h-7 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      </div>
      <div>
        <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">Checked by</p>
        <p className="font-bold text-gray-900 mt-0.5">
          Eduentry Assessment Team
        </p>
        <p className="text-sm text-gray-600 leading-relaxed mt-2">
          This is the team that builds and maintains the Eduentry assessment and its scoring. The review is our own, not an independent one.
        </p>
      </div>
    </aside>
  )
}
