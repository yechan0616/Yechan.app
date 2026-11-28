import type { CollectionConfig } from 'payload'

import { isLoggedIn } from 'shared/access/is-logged-in'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Admin', plural: 'Admins' },
  admin: { useAsTitle: 'email' },
  access: {
    read: isLoggedIn,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  // TODO: replace with passkey auth
  auth: true,
  fields: [],
}
