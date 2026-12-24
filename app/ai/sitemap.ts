import type { MetadataRoute } from 'next'
import { INSIGHT_SLUGS } from './insights/content'
import { INSIGHT_SLUGS_TR } from './tr/insights/content'
import { insightDates } from './insights/dates'

const BASE = 'https://eduentry.ai'

export default function sitemap(): MetadataRoute.Sitemap {
  const insightPages: MetadataRoute.Sitemap = INSIGHT_SLUGS.map(slug => ({
    url: `${BASE}/insights/${slug}`,
    lastModified: insightDates(slug, 'en').modified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const insightPagesTR: MetadataRoute.Sitemap = INSIGHT_SLUGS_TR.map(slug => ({
    url: `${BASE}/tr/insights/${slug}`,
    lastModified: insightDates(slug, 'tr').modified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const staticPages: MetadataRoute.Sitemap = [
    // The bare domain redirects by browser language, so the English page is listed instead
    { url: `${BASE}/en`,                       lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 1.0 },
    { url: `${BASE}/tr`,                        lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/es`,                        lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/fr`,                        lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/ar`,                        lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/ru`,                        lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/zh`,                        lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/tech`,                      lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/business`,                  lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/data-analytics`,            lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/digital-marketing`,         lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/insights`,                       lastModified: '2026-12-25', changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/work-experience`,               lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/work-experience/apply`,         lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/tr/insights`,                   lastModified: '2026-12-25', changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/tr/work-experience`,            lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/tr/work-experience/apply`,      lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/es/work-experience`,            lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/fr/work-experience`,            lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/ar/work-experience`,            lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/ru/work-experience`,            lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/zh/work-experience`,            lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/es/work-experience/apply`,      lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/fr/work-experience/apply`,      lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/ar/work-experience/apply`,      lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/ru/work-experience/apply`,      lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/zh/work-experience/apply`,      lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/about`,                     lastModified: '2026-10-15', changeFrequency: 'yearly',  priority: 0.6 },
    { url: `${BASE}/tr/teknoloji`,               lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/tr/is-dunyasi`,              lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/tr/veri-analitigi`,          lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/tr/dijital-pazarlama`,       lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/es/tecnologia`,              lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/es/empresa`,                 lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/es/analisis-de-datos`,       lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/es/marketing-digital`,       lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/fr/technologie`,             lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/fr/entreprise`,              lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/fr/analyse-de-donnees`,      lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/fr/marketing-digital`,       lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/ar/taqniya`,                 lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/ar/aamal`,                   lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/ar/bayanat`,                 lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/ar/tawiq`,                   lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/zh/keji`,                    lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/zh/shangye`,                 lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/zh/shuju`,                   lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/zh/yingxiao`,                lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/ru/tekhnologii`,             lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/ru/biznes`,                  lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/ru/analiz-dannykh`,          lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/ru/tsifrovoy-marketing`,     lastModified: '2026-12-25', changeFrequency: 'monthly', priority: 0.8 },
  ]

  // Blog posts live on eduentry.com; eduentry.ai/…/blog URLs redirect there
  return [...staticPages, ...insightPages, ...insightPagesTR]
}
