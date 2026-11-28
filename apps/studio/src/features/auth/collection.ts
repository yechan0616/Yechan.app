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
  auth: true,
  hooks: {
    beforeDelete: [
      async ({ id, req }) => {
        await req.payload.delete({
          collection: 'passkeys',
          where: { user: { equals: id } },
          overrideAccess: true,
          req,
        })
      },
    ],
  },
  fields: [
    {
      name: 'passkeys',
      type: 'ui',
      admin: {
        components: {
          Field: '/features/auth/components/PasskeyManager/passkey-manager.index#PasskeyManager',
        },
      },
    },
  ],
}
