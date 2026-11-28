import type { NumberField } from 'payload'

export const orderField = (): NumberField => ({
  name: 'order',
  type: 'number',
  label: 'Order',
  index: true,
  admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
})
