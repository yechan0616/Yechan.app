import type { Block } from 'payload'

import { blockBaseFields } from '../base-fields'

export const PageIntro: Block = {
  slug: 'pageIntro',
  interfaceName: 'PageIntroBlock',
  labels: { singular: 'Page intro', plural: 'Page intros' },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'backLabel',
          type: 'text',
          label: 'Back link label',
          localized: true,
          admin: { description: 'Hidden when empty. e.g. Back to home' },
        },
        {
          name: 'backHref',
          type: 'text',
          label: 'Back link path',
          defaultValue: '/',
          admin: { description: 'Path without locale. e.g. / , /projects' },
        },
      ],
    },
    { name: 'title', type: 'text', label: 'Title', required: true, localized: true },
    { name: 'description', type: 'textarea', label: 'Description', localized: true },
    ...blockBaseFields(),
  ],
}
