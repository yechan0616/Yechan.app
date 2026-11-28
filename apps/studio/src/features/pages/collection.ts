import type { CollectionConfig } from 'payload'

import { blocks } from 'blocks'
import { isLoggedIn } from 'shared/access/is-logged-in'
import { publishedOrLoggedIn } from 'shared/access/published-or-logged-in'
import { slugField } from 'shared/fields/slug'

import { revalidatePage, revalidatePageDelete } from './hooks'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: '페이지', plural: '페이지' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
  },
  access: {
    read: publishedOrLoggedIn,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', label: '제목', required: true, localized: true },
    slugField(),
    { name: 'layout', type: 'blocks', label: '구성', blocks },
  ],
  hooks: {
    afterChange: [revalidatePage],
    afterDelete: [revalidatePageDelete],
  },
}
