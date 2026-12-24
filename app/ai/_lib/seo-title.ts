const SUFFIX = ' | Eduentry.ai'

/**
 * Search results cut titles at roughly 60 to 65 characters. Long titles lose the site
 * name first, then everything after the first dash or colon.
 */
export function seoTitle(title: string): { absolute: string } {
  if ((title + SUFFIX).length <= 65) return { absolute: title + SUFFIX }
  if (title.length <= 65) return { absolute: title }
  const short = title.split(/ — |: |：/)[0]
  return { absolute: (short + SUFFIX).length <= 65 ? short + SUFFIX : short }
}
