import type { Block } from 'payload'

import { timelineTypes } from 'shared/fields/options'

import { blockBaseFields } from '../base-fields'

export const Timeline: Block = {
  slug: 'timeline',
  interfaceName: 'TimelineBlock',
  labels: { singular: 'History', plural: 'History' },
  admin: { group: 'Data' },
  fields: [
    { name: 'heading', type: 'text', label: 'Title', localized: true },
    {
      name: 'types',
      type: 'select',
      label: 'Type',
      hasMany: true,
      options: timelineTypes,
      admin: { description: 'All when empty' },
    },
    ...blockBaseFields(),
  ],
}
