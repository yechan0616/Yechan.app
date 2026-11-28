import type { CollectionConfig } from 'payload'

import { tags } from '@yechan/cms-types'

import { isLoggedIn } from 'shared/access/is-logged-in'
import { visibleOrLoggedIn } from 'shared/access/visible-or-logged-in'
import { orderField } from 'shared/fields/order'
import { visibilityField } from 'shared/fields/visibility'
import { revalidateCollection } from 'shared/hooks/revalidate'

export const Certifications: CollectionConfig = {
  slug: 'certifications',
  labels: { singular: 'Certification', plural: 'Certifications' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'issuer', 'issuedAt', 'order'],
  },
  defaultSort: 'order',
  access: {
    read: visibleOrLoggedIn,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'name', type: 'text', label: 'Name', required: true, localized: true },
    {
      type: 'row',
      fields: [
        { name: 'issuer', type: 'text', label: 'Issuer', localized: true },
        { name: 'level', type: 'text', label: 'Level', localized: true },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'issuedAt',
          type: 'date',
          label: 'Issued on',
          admin: { date: { pickerAppearance: 'dayOnly' } },
        },
        {
          name: 'expiresAt',
          type: 'date',
          label: 'Expires on',
          admin: { date: { pickerAppearance: 'dayOnly' } },
        },
      ],
    },
    { name: 'credentialId', type: 'text', label: 'Credential ID' },
    { name: 'url', type: 'text', label: 'Verification link' },
    orderField(),
    visibilityField(),
  ],
  hooks: revalidateCollection(tags.certifications),
}
