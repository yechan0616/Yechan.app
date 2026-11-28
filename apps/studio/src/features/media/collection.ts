import type { CollectionConfig } from 'payload'

import { tags } from '@yechan/cms-types'

import { isLoggedIn } from 'shared/access/is-logged-in'
import { revalidateCollection } from 'shared/hooks/revalidate'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Media', plural: 'Media' },
  access: {
    read: () => true,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  upload: {
    staticDir: process.env.MEDIA_DIR ?? 'media',
    imageSizes: [
      { name: 'thumbnail', width: 400 },
      { name: 'card', width: 800 },
      { name: 'full', width: 1600 },
    ],
  },
  fields: [
    { name: 'alt', type: 'text', label: 'Alt text', localized: true },
    { name: 'caption', type: 'text', label: 'Caption', localized: true },
  ],
  hooks: revalidateCollection(tags.media),
}
