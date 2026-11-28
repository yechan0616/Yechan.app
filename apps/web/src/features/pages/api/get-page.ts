import 'server-only'

import { tags, type Locale, type Page } from '@yechan/cms-types'

import { cmsFetch } from 'shared/lib/cms/client'

export async function getPageBySlug(slug: string, locale: Locale) {
  const data = await cmsFetch<{ docs: Page[] }>('/api/pages', {
    query: { 'where[slug][equals]': slug, locale, depth: 1, limit: 1 },
    tags: [tags.page(slug), tags.media],
  })
  return data.docs[0] ?? null
}
