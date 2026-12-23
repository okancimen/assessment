import { Fragment } from 'react'

/** Renders **bold** and [label](url) from a dictionary string. */
export function RichText({ text, linkClassName }: { text: string; linkClassName?: string }) {
  return (
    <>
      {text.split(/(\*\*.+?\*\*|\[[^\]]+\]\(https?:\/\/[^)\s]+(?:\([^)]*\))?\))/g).map((part, i) => {
        if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
        const link = part.match(/^\[([^\]]+)\]\((.+)\)$/)
        if (link) return <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className={linkClassName}>{link[1]}</a>
        return <Fragment key={i}>{part}</Fragment>
      })}
    </>
  )
}

// A run of digits, single letters and maths signs, e.g. "12 ÷ 4 = ?" or "-5".
const MATHS = /([-−(]?[0-9a-zA-Zπ√(][0-9a-zA-Z\s+\-−×÷=<>≤≥≠√π().,%²³^/:?_]*)/g
const OPERATOR = /[+\-−×÷=<>≤≥≠/^:]/

/**
 * Question text inside a right-to-left page. Without isolation the browser mirrors
 * "12 ÷ 4" into "4 ÷ 12", which changes the question.
 */
export function TestText({ text, rtl }: { text: string; rtl?: boolean }) {
  if (!rtl) return <>{text}</>
  return (
    <>
      {text.split(MATHS).map((part, i) => {
        if (i % 2 === 0 || !OPERATOR.test(part)) return <Fragment key={i}>{part}</Fragment>
        const run = part.trimEnd()
        return <Fragment key={i}><bdi dir="ltr">{run}</bdi>{part.slice(run.length)}</Fragment>
      })}
    </>
  )
}
