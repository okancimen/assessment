/**
 * When each article was published and last changed. The sitemap and the article's
 * structured data both read this, so change it when you edit an article.
 */
interface Dates { published: string; modified: string }

const FIRST_SET: Dates = { published: '2026-10-15', modified: '2026-12-24' }

const SECOND_SET = [
  'how-to-pass-internship-aptitude-test',
  'best-work-experience-year-10-uk',
  'data-analytics-internship-students-uk',
  'ucas-personal-statement-work-experience',
  'digital-marketing-internship-no-experience',
]

/** Only articles that differ from the first set. Turkish ones start with tr/. */
const DATES: Record<string, Dates> = {
  ...Object.fromEntries(SECOND_SET.map((s) => [s, { published: '2026-10-28', modified: '2026-12-24' }])),
  ...Object.fromEntries(SECOND_SET.map((s) => [`tr/${s}`, { published: '2026-10-29', modified: '2026-12-24' }])),
}

export function insightDates(slug: string, locale: 'en' | 'tr'): Dates {
  return DATES[locale === 'tr' ? `tr/${slug}` : slug] ?? FIRST_SET
}
