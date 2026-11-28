import type { GlobalConfig } from 'payload'

import { isLoggedIn } from 'shared/access/is-logged-in'
import { revalidateGlobal } from 'shared/hooks/revalidate'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: 'Menu',
  access: {
    read: () => true,
    update: isLoggedIn,
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: 'Menu items',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', label: 'Name', required: true, localized: true },
            {
              name: 'type',
              type: 'select',
              label: 'Type',
              defaultValue: 'anchor',
              options: [
                { label: 'Page', value: 'page' },
                { label: 'Section anchor', value: 'anchor' },
                { label: 'External link', value: 'external' },
              ],
            },
          ],
        },
        {
          name: 'page',
          type: 'relationship',
          label: 'Page',
          relationTo: 'pages',
          admin: { condition: (_, item) => item?.type === 'page' },
        },
        {
          name: 'anchor',
          type: 'text',
          label: 'Anchor ID',
          admin: { condition: (_, item) => item?.type === 'anchor' },
        },
        {
          name: 'url',
          type: 'text',
          label: 'URL',
          admin: { condition: (_, item) => item?.type === 'external' },
        },
      ],
    },
    {
      name: 'showLocaleSwitcher',
      type: 'checkbox',
      label: 'Show language switcher',
      defaultValue: true,
    },
  ],
  hooks: { afterChange: [revalidateGlobal] },
}
