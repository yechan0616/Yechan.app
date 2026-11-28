import type { CollectionConfig } from 'payload'

import { tags } from '@yechan/cms-types'

import { isLoggedIn } from 'shared/access/is-logged-in'
import { visibleOrLoggedIn } from 'shared/access/visible-or-logged-in'
import { skillCategories } from 'shared/fields/options'
import { orderField } from 'shared/fields/order'
import { slugField } from 'shared/fields/slug'
import { visibilityField } from 'shared/fields/visibility'
import { revalidateCollection } from 'shared/hooks/revalidate'

export const Skills: CollectionConfig = {
  slug: 'skills',
  labels: { singular: 'Skill', plural: 'Skills' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'isPrimary', 'showInSkills', 'order'],
  },
  defaultSort: 'order',
  access: {
    read: visibleOrLoggedIn,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'name', type: 'text', label: 'Name', required: true },
    slugField('name'),
    { name: 'icon', type: 'upload', label: 'Icon', relationTo: 'media' },
    { name: 'category', type: 'select', label: 'Category', options: skillCategories },
    {
      type: 'row',
      fields: [
        {
          name: 'isPrimary',
          type: 'checkbox',
          label: 'Primary skill',
          defaultValue: false,
        },
        {
          name: 'showInSkills',
          type: 'checkbox',
          label: 'Show in skills section',
          defaultValue: true,
          admin: { description: 'Turn off if only used in project stacks.' },
        },
      ],
    },
    { name: 'url', type: 'text', label: 'Official site' },
    orderField(),
    visibilityField(),
  ],
  hooks: revalidateCollection(tags.skills),
}
