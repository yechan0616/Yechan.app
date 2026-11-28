import type { Block } from 'payload'

import { blockBaseFields } from '../base-fields'

export const Overview: Block = {
  slug: 'overview',
  interfaceName: 'OverviewBlock',
  labels: { singular: 'Overview (3 columns)', plural: 'Overviews (3 columns)' },
  admin: { group: 'Data' },
  fields: [
    {
      name: 'sections',
      type: 'array',
      label: 'Columns',
      maxRows: 3,
      fields: [
        { name: 'heading', type: 'text', label: 'Title', localized: true },
        {
          type: 'row',
          fields: [
            {
              name: 'source',
              type: 'select',
              label: 'Content source',
              defaultValue: 'featuredProjects',
              options: [
                { label: 'Featured projects', value: 'featuredProjects' },
                { label: 'Pick projects', value: 'projects' },
                { label: 'History', value: 'timeline' },
              ],
            },
            { name: 'limit', type: 'number', label: 'Max items', min: 1, defaultValue: 3 },
          ],
        },
        {
          name: 'projects',
          type: 'relationship',
          label: 'Projects',
          relationTo: 'projects',
          hasMany: true,
          admin: { condition: (_, section) => section?.source === 'projects' },
        },
        {
          type: 'row',
          fields: [
            {
              name: 'viewAllLabel',
              type: 'text',
              label: 'View all label',
              localized: true,
              admin: { description: 'Hidden when empty.' },
            },
            {
              name: 'viewAllHref',
              type: 'text',
              label: 'View all path',
              admin: { description: 'Path without locale. e.g. /projects' },
            },
          ],
        },
      ],
    },
    ...blockBaseFields(),
  ],
}
