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
  label: '슬러그',
  required: true,
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: 'URL에 쓰이는 이름. 비워 두면 제목으로 만들어집니다.',
  },
  hooks: { beforeValidate: [formatSlug(source)] },
})
