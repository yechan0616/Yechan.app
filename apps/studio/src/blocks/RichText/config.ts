import type { Block } from 'payload'

import { blockBaseFields } from '../base-fields'

export const RichText: Block = {
  slug: 'richText',
  interfaceName: 'RichTextBlock',
  labels: { singular: 'Text', plural: 'Text' },
  fields: [
    { name: 'heading', type: 'text', label: 'Title', localized: true },
    { name: 'content', type: 'richText', label: 'Content', localized: true },
    ...blockBaseFields(),
  ],
}
