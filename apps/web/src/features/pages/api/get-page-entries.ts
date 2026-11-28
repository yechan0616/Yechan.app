import 'server-only'

import { tags, type Page } from '@yechan/cms-types'

import { cmsFetch } from 'shared/lib/cms/client'
import { selectQuery } from 'shared/lib/cms/select-query'

export const getPageEntries = () =>
  cmsFetch<{ docs: Pick<Page, 'id' | 'slug' | 'updatedAt'>[] }>('/api/pages', {
    query: { depth: 0, pagination: false, ...selectQuery(['slug', 'updatedAt']) },
    tags: [tags.pages],
  }).then((data) => data.docs)
