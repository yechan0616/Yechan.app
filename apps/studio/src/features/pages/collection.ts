import type { CollectionConfig } from 'payload'

import { tags } from '@yechan/cms-types'

import { blocks } from 'blocks'
import { isLoggedIn } from 'shared/access/is-logged-in'
import { publishedOrLoggedIn } from 'shared/access/published-or-logged-in'
import { seoField } from 'shared/fields/seo'
import { slugField } from 'shared/fields/slug'
import { revalidateBySlug } from 'shared/hooks/revalidate'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Page', plural: 'Pages' },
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
    { name: 'title', type: 'text', label: 'Title', required: true, localized: true },
    slugField(),
    { name: 'layout', type: 'blocks', label: 'Layout', blocks },
    seoField(),
  ],
  hooks: revalidateBySlug(tags.page, tags.pages),
}
