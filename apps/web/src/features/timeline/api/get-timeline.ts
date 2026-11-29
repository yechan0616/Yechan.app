import 'server-only'

import { tags, type Locale, type Timeline } from '@yechan/cms-types'

import { cmsFetch } from 'shared/lib/cms/client'
import { listQuery } from 'shared/lib/cms/list-query'
import { selectQuery } from 'shared/lib/cms/select-query'

type Options = {
  types?: string[] | null
  limit?: number | null
  highlighted?: boolean
}

const FIELDS = ['title', 'description', 'organization', 'date', 'type', '_order'] as const

export type TimelineSummary = Pick<Timeline, 'id' | (typeof FIELDS)[number]>

export const getTimeline = async (locale: Locale, { types, limit, highlighted }: Options = {}) => {
  const data = await cmsFetch<{ docs: TimelineSummary[] }>('/api/timeline', {
    query: {
      locale,
      sort: '-date,_order',
      depth: 0,
      ...selectQuery(FIELDS),
      'where[type][in]': types?.length ? types.join(',') : undefined,
      'where[isHighlighted][equals]': highlighted || undefined,
      ...listQuery(limit),
    },
    tags: [tags.timeline],
  })
  return data.docs
}
