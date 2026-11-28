import type { Access, CollectionConfig } from 'payload'

const ownOnly: Access = ({ req: { user } }) => (user ? { user: { equals: user.id } } : false)

const denied: Access = () => false

export const Passkeys: CollectionConfig = {
  slug: 'passkeys',
  labels: { singular: 'Passkey', plural: 'Passkeys' },
  admin: { hidden: true },
  access: { read: ownOnly, create: denied, update: denied, delete: ownOnly },
  fields: [
    { name: 'user', type: 'relationship', relationTo: 'users', required: true, index: true },
    { name: 'name', type: 'text' },
    { name: 'credentialId', type: 'text', required: true, unique: true, index: true },
    { name: 'publicKey', type: 'text', required: true },
    { name: 'counter', type: 'number', required: true, defaultValue: 0 },
    { name: 'transports', type: 'json' },
    { name: 'lastUsedAt', type: 'date' },
  ],
}

export const PasskeyChallenges: CollectionConfig = {
  slug: 'passkeyChallenges',
  admin: { hidden: true },
  access: { read: denied, create: denied, update: denied, delete: denied },
  fields: [
    { name: 'challenge', type: 'text', required: true },
    {
      name: 'type',
      type: 'select',
      required: true,
      options: ['registration', 'authentication'],
    },
    { name: 'user', type: 'relationship', relationTo: 'users' },
    { name: 'ip', type: 'text', index: true },
    { name: 'expiresAt', type: 'date', required: true, index: true },
  ],
}
