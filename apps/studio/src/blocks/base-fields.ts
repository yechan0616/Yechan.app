import type { Field } from 'payload'

export const blockBaseFields = (): Field[] => [
  {
    name: 'anchorId',
    type: 'text',
    label: '앵커 ID',
    admin: { description: '예: projects → #projects 로 이동' },
  },
  {
    name: 'isVisible',
    type: 'checkbox',
    label: '보이기',
    defaultValue: true,
  },
]
