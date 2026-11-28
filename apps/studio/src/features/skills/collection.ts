import type { CollectionConfig } from 'payload'

import { tags } from '@yechan/cms-types'

import { isLoggedIn } from 'shared/access/is-logged-in'
import { visibleOrLoggedIn } from 'shared/access/visible-or-logged-in'
import { orderField } from 'shared/fields/order'
import { slugField } from 'shared/fields/slug'
import { visibilityField } from 'shared/fields/visibility'
import { revalidateCollection } from 'shared/hooks/revalidate'

export const Skills: CollectionConfig = {
  slug: 'skills',
  labels: { singular: 'Skill', plural: 'Skills' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'order'],
  },
  defaultSort: 'order',
  access: {
    read: visibleOrLoggedIn,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'name', type: 'text', label: 'Name', required: true },
    slugField('name'),
    orderField(),
    visibilityField(),
  ],
  hooks: revalidateCollection(tags.skills),
}
