import 'server-only'

import { tags, type Locale, type Profile } from '@yechan/cms-types'

import { cmsFetch } from 'shared/lib/cms/client'

export const getProfile = (locale: Locale) =>
  cmsFetch<Profile>('/api/globals/profile', {
    query: { locale, depth: 1 },
    tags: [tags.global('profile'), tags.media],
  })
