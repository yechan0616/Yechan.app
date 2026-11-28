import type { ArrayField, Option } from 'payload'

import { linkTypes } from './options'

export const linksField = (options: Option[] = linkTypes, name = 'links'): ArrayField => ({
  name,
  type: 'array',
  label: 'Links',
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'type', type: 'select', label: 'Type', options, defaultValue: 'other' },
        { name: 'label', type: 'text', label: 'Label', localized: true },
        { name: 'url', type: 'text', label: 'URL', required: true },
      ],
    },
  ],
})
