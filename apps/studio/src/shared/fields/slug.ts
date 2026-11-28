import type { FieldHook, TextField } from 'payload'

const toSlug = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}\s-]/gu, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')

const formatSlug =
  (source: string): FieldHook =>
  ({ value, data }) => {
    if (typeof value === 'string' && value) return toSlug(value)
    const fallback = data?.[source]
    return typeof fallback === 'string' ? toSlug(fallback) : value
  }

export const slugField = (source = 'title'): TextField => ({
  name: 'slug',
  type: 'text',
  label: 'Slug',
  required: true,
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: 'Used in the URL. Generated from the title when empty.',
  },
  hooks: { beforeValidate: [formatSlug(source)] },
})
