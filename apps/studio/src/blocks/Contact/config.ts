import type { Block } from 'payload'

import { blockBaseFields } from '../base-fields'

export const Contact: Block = {
  slug: 'contact',
  interfaceName: 'ContactBlock',
  labels: { singular: 'Contact', plural: 'Contact' },
  admin: { group: 'Data' },
  fields: [
    { name: 'heading', type: 'text', label: 'Title', localized: true },
    { name: 'text', type: 'textarea', label: 'Text', localized: true },
    {
      type: 'row',
      fields: [
        { name: 'showEmail', type: 'checkbox', label: 'Email', defaultValue: true },
        { name: 'showSocialLinks', type: 'checkbox', label: 'Social links', defaultValue: true },
      ],
    },
    ...blockBaseFields(),
  ],
}
