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
      type: 'row',
      fields: [
        { name: 'role', type: 'text', label: 'Role', localized: true },
        { name: 'tagline', type: 'text', label: 'Tagline', localized: true },
      ],
    },
    { name: 'bio', type: 'richText', label: 'Bio', localized: true },
    {
      type: 'row',
      fields: [
        { name: 'profileImage', type: 'upload', label: 'Profile image', relationTo: 'media' },
        {
          name: 'bannerImage',
          type: 'upload',
          label: 'Banner image',
          relationTo: 'media',
          admin: { description: 'Hidden when empty.' },
        },
      ],
    },
    { name: 'email', type: 'email', label: 'Email' },
    linksField(socialPlatforms, 'socialLinks'),
    { name: 'resume', type: 'upload', label: 'Resume', relationTo: 'media' },
  ],
  hooks: { afterChange: [revalidateGlobal] },
}
