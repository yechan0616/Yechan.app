import 'server-only'

import { tags, type Locale, type Timeline } from '@yechan/cms-types'

import { cmsFetch } from 'shared/lib/cms/client'
import { listQuery } from 'shared/lib/cms/list-query'

type Options = {
  types?: string[] | null
  limit?: number | null
  highlighted?: boolean
}

export const getTimeline = async (locale: Locale, { types, limit, highlighted }: Options = {}) => {
  const data = await cmsFetch<{ docs: Timeline[] }>('/api/timeline', {
    query: {
      locale,
      sort: '-date,order',
      depth: 0,
      'where[type][in]': types?.length ? types.join(',') : undefined,
      'where[isHighlighted][equals]': highlighted || undefined,
      ...listQuery(limit),
    },
    tags: [tags.timeline],
  })
  return data.docs
}
