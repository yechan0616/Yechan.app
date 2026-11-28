import type { CollectionConfig } from 'payload'

import { tags } from '@yechan/cms-types'

import { isLoggedIn } from 'shared/access/is-logged-in'
import { revalidate } from 'shared/lib/revalidate'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: '미디어', plural: '미디어' },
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
    { name: 'alt', type: 'text', label: '대체 텍스트', localized: true },
    { name: 'caption', type: 'text', label: '캡션', localized: true },
  ],
  hooks: {
    afterChange: [
      async ({ doc }) => {
        await revalidate([tags.media])
        return doc
      },
    ],
    afterDelete: [
      async ({ doc }) => {
        await revalidate([tags.media])
        return doc
      },
    ],
  },
}
