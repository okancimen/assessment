import type { ReactNode } from 'react'
import { getBlogContent } from './content'
import type { BlogLocale } from '@/lib/blog-alternates'

const ENGLISH_ONLY_NOTE: Record<BlogLocale, string> = {
  tr: 'Bu yazının Türkçe çevirisi henüz hazır değil. Aşağıda İngilizce metni bulabilirsiniz.',
  es: 'Este artículo aún no está traducido al español. A continuación puedes leer el texto en inglés.',
  fr: "Cet article n'est pas encore traduit en français. Vous pouvez lire ci-dessous le texte en anglais.",
  ar: 'لم تُترجم هذه المقالة إلى العربية بعد. يمكنك قراءة النص الإنجليزي أدناه.',
  ru: 'Эта статья пока не переведена на русский язык. Ниже приведён текст на английском.',
  zh: '本文尚未翻译成中文，以下为英文原文。',
}

/**
 * Finds the article body for a translated post. Translations are stored under
 * either the English slug (contentSlug) or the translated slug, so both are
 * tried before falling back to the English article with a short note.
 */
export function localizedBlogContent(
  locale: BlogLocale,
  translations: Record<string, ReactNode>,
  slug: string,
  contentSlug?: string,
): ReactNode {
  const translated = (contentSlug && translations[contentSlug]) || translations[slug]
  if (translated) return translated

  const english = getBlogContent(contentSlug ?? slug)
  if (!english) return null
  return (
    <>
      <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        {ENGLISH_ONLY_NOTE[locale]}
      </p>
      <div lang="en" dir="ltr" className="space-y-12">{english}</div>
    </>
  )
}
