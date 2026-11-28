import type { CollectionConfig } from 'payload'

import { tags } from '@yechan/cms-types'

import { isLoggedIn } from 'shared/access/is-logged-in'
import { visibleOrLoggedIn } from 'shared/access/visible-or-logged-in'
import { dateWithPrecisionField } from 'shared/fields/date-with-precision'
import { linksField } from 'shared/fields/links'
import { timelineTypes } from 'shared/fields/options'
import { orderField } from 'shared/fields/order'
import { visibilityField } from 'shared/fields/visibility'
import { revalidateCollection } from 'shared/hooks/revalidate'

export const Timeline: CollectionConfig = {
  slug: 'timeline',
  labels: { singular: 'History', plural: 'History' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'date', 'type', 'order'],
  },
  defaultSort: '-date',
  access: {
    read: visibleOrLoggedIn,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'title', type: 'text', label: 'Title', required: true, localized: true },
    { name: 'description', type: 'textarea', label: 'Description', localized: true },
    dateWithPrecisionField(),
    { name: 'type', type: 'select', label: 'Type', options: timelineTypes },
    {
      type: 'row',
      fields: [
        { name: 'organization', type: 'text', label: 'Organization', localized: true },
        { name: 'result', type: 'text', label: 'Result', localized: true },
      ],
    },
    { name: 'project', type: 'relationship', label: 'Related project', relationTo: 'projects' },
    linksField(),
    {
      name: 'isHighlighted',
      type: 'checkbox',
      label: 'Highlighted',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    orderField(),
    visibilityField(),
  ],
  hooks: revalidateCollection(tags.timeline),
}
