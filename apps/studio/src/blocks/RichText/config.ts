import type { Block } from 'payload'

import { blockBaseFields } from '../base-fields'

export const RichText: Block = {
  slug: 'richText',
  interfaceName: 'RichTextBlock',
  labels: { singular: '글', plural: '글' },
  fields: [
    { name: 'heading', type: 'text', label: '제목', localized: true },
    { name: 'content', type: 'richText', label: '내용', localized: true },
    ...blockBaseFields(),
  ],
}
