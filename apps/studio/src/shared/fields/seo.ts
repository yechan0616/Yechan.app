import type { GroupField } from 'payload'

export const seoField = (): GroupField => ({
  name: 'seo',
  type: 'group',
  label: 'SEO',
  fields: [
    { name: 'title', type: 'text', label: 'Title', localized: true },
    { name: 'description', type: 'textarea', label: 'Description', localized: true },
    { name: 'ogImage', type: 'upload', label: 'Share image', relationTo: 'media' },
  ],
})
