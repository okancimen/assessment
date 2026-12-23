import type { Metadata } from 'next'

const BRAND_SUFFIX = ' | Eduentry'
const MAX_TITLE_WIDTH = 60

// Approximate how wide a title renders in search results: CJK characters take about two Latin slots
function titleWidth(s: string): number {
  let w = 0
  for (const ch of s) w += /[　-鿿가-힯＀-￯]/.test(ch) ? 2 : 1
  return w
}

// Adds the brand suffix only when the full title still fits in a search result
export function brandedTitle(title: string): Metadata['title'] {
  return { absolute: titleWidth(title + BRAND_SUFFIX) <= MAX_TITLE_WIDTH ? title + BRAND_SUFFIX : title }
}

const MAX_DESCRIPTION_WIDTH = 160

/** Fits a description into a search snippet: whole sentences if possible, otherwise whole words. */
export function metaDescription(text: string): string {
  if (titleWidth(text) <= MAX_DESCRIPTION_WIDTH) return text
  let end = 0
  for (let w = 0; end < text.length; end++) {
    w += titleWidth(text[end])
    if (w > MAX_DESCRIPTION_WIDTH - 1) break
  }
  const head = text.slice(0, end)
  const sentences = head.match(/^[\s\S]*(?:[.!?؟](?=\s)|[。！？])/u)?.[0]
  if (sentences && titleWidth(sentences) >= 90) return sentences
  const words = /\s/.test(head) ? head.slice(0, head.lastIndexOf(' ')) : head
  return `${words.replace(/[\s,;:،，、；：—–·(-]+$/u, '')}…`
}
