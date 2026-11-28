import type { Block } from 'payload'

import { blockBaseFields } from '../base-fields'

export const ProjectList: Block = {
  slug: 'projectList',
  interfaceName: 'ProjectListBlock',
  labels: { singular: 'Project list', plural: 'Project lists' },
  admin: { group: 'Data' },
  fields: [
    { name: 'heading', type: 'text', label: 'Title', localized: true },
    {
      type: 'row',
      fields: [
        {
          name: 'source',
          type: 'select',
          label: 'Projects to show',
          defaultValue: 'all',
          options: [
            { label: 'All', value: 'all' },
            { label: 'Featured only', value: 'featured' },
            { label: 'Pick manually', value: 'manual' },
          ],
        },
        { name: 'pageSize', type: 'number', label: 'Items per page', min: 1, defaultValue: 5 },
      ],
    },
    {
      name: 'projects',
      type: 'relationship',
      label: 'Projects',
      relationTo: 'projects',
      hasMany: true,
      admin: { condition: (_, block) => block?.source === 'manual' },
    },
    ...blockBaseFields(),
  ],
}
