import type { GlobalConfig } from 'payload'

import { isLoggedIn } from 'shared/access/is-logged-in'
import { seoField } from 'shared/fields/seo'
import { revalidateGlobal } from 'shared/hooks/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'siteSettings',
  label: 'Site settings',
  access: {
    read: () => true,
    update: isLoggedIn,
  },
  fields: [
    { name: 'siteName', type: 'text', label: 'Site name' },
    seoField(),
    { name: 'favicon', type: 'upload', label: 'Favicon', relationTo: 'media' },
  ],
  hooks: { afterChange: [revalidateGlobal] },
}
