import type { Field } from 'payload'

export const dateWithPrecisionField = (): Field => ({
  type: 'row',
  fields: [
    {
      name: 'date',
      type: 'date',
      label: 'Date',
      index: true,
      admin: { date: { pickerAppearance: 'dayOnly' } },
    },
    {
      name: 'endDate',
      type: 'date',
      label: 'End date',
      admin: { date: { pickerAppearance: 'dayOnly' } },
    },
    {
      name: 'datePrecision',
      type: 'select',
      label: 'Display precision',
      defaultValue: 'year',
      options: [
        { label: 'Year', value: 'year' },
        { label: 'Year.Month', value: 'month' },
        { label: 'Year.Month.Day', value: 'day' },
      ],
    },
  ],
})
