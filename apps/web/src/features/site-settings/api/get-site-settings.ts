import 'server-only'

import { tags, type Locale, type SiteSetting } from '@yechan/cms-types'

import { cmsFetch } from 'shared/lib/cms/client'

export const getSiteSettings = (locale: Locale) =>
  cmsFetch<SiteSetting>('/api/globals/siteSettings', {
    query: { locale, depth: 1 },
    tags: [tags.global('siteSettings'), tags.media],
  })
