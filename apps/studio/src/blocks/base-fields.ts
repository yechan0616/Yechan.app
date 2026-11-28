import type { Field } from 'payload'

export const blockBaseFields = (): Field[] => [
  {
    name: 'anchorId',
    type: 'text',
    label: 'Anchor ID',
    admin: { description: 'e.g. projects → links to #projects' },
  },
  {
    name: 'isVisible',
    type: 'checkbox',
    label: 'Visible',
    defaultValue: true,
  },
]
