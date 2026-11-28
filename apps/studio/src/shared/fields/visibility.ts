import type { CheckboxField } from 'payload'

export const visibilityField = (): CheckboxField => ({
  name: 'isVisible',
  type: 'checkbox',
  label: 'Visible',
  defaultValue: true,
  index: true,
  admin: { position: 'sidebar', description: 'Hides from the site without deleting.' },
})
