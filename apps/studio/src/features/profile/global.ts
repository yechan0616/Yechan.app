import type { GlobalConfig } from 'payload'

import { isLoggedIn } from 'shared/access/is-logged-in'
import { linksField } from 'shared/fields/links'
import { socialPlatforms } from 'shared/fields/options'
import { revalidateGlobal } from 'shared/hooks/revalidate'

export const Profile: GlobalConfig = {
  slug: 'profile',
  label: 'Profile',
  access: {
    read: () => true,
    update: isLoggedIn,
  },
  fields: [
    { name: 'name', type: 'text', label: 'Name', required: true },
    {
      name: 'tagline',
      type: 'text',
      label: 'Tagline',
      localized: true,
      admin: { description: 'Shown on the home page when Bio is empty.' },
    },
    { name: 'bio', type: 'richText', label: 'Bio', localized: true },
    { name: 'email', type: 'email', label: 'Email' },
    linksField(socialPlatforms, 'socialLinks'),
  ],
  hooks: { afterChange: [revalidateGlobal] },
}
