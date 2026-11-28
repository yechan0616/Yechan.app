import type { CollectionConfig } from 'payload'

import { tags } from '@yechan/cms-types'

import { isLoggedIn } from 'shared/access/is-logged-in'
import { publishedVisibleOrLoggedIn } from 'shared/access/visible-or-logged-in'
import { dateWithPrecisionField } from 'shared/fields/date-with-precision'
import { linksField } from 'shared/fields/links'
import { projectLinkTypes } from 'shared/fields/options'
import { orderField } from 'shared/fields/order'
import { slugField } from 'shared/fields/slug'
import { visibilityField } from 'shared/fields/visibility'
import { revalidateBySlug } from 'shared/hooks/revalidate'

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Project', plural: 'Projects' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'date', 'status', 'isFeatured', 'order', '_status'],
  },
  defaultSort: 'order',
  access: {
    read: publishedVisibleOrLoggedIn,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', label: 'Name', required: true },
    slugField(),
    { name: 'tagline', type: 'text', label: 'Tagline', localized: true },
    { name: 'thumbnail', type: 'upload', label: 'Thumbnail', relationTo: 'media' },
    dateWithPrecisionField(),
    {
      type: 'row',
      fields: [
        {
          name: 'status',
          type: 'select',
          label: 'Status',
          enumName: 'enum_projects_project_status',
          options: [
            { label: 'In progress', value: 'in-progress' },
            { label: 'Completed', value: 'completed' },
            { label: 'Maintained', value: 'maintained' },
            { label: 'Archived', value: 'archived' },
          ],
        },
        {
          name: 'type',
          type: 'select',
          label: 'Type',
          options: [
            { label: 'Work', value: 'work' },
            { label: 'Personal', value: 'personal' },
            { label: 'Team', value: 'team' },
            { label: 'Hackathon', value: 'hackathon' },
            { label: 'Competition', value: 'competition' },
            { label: 'Other', value: 'other' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'role', type: 'text', label: 'Role', localized: true },
        { name: 'team', type: 'text', label: 'Team', localized: true },
      ],
    },
    {
      name: 'stack',
      type: 'relationship',
      label: 'Stack',
      relationTo: 'skills',
      hasMany: true,
    },
    linksField(projectLinkTypes),
    { name: 'scope', type: 'text', label: 'Scope', localized: true },
    { name: 'summary', type: 'textarea', label: 'Overview', localized: true },
    {
      name: 'stackNote',
      type: 'text',
      label: 'Stack note',
      localized: true,
      admin: { description: 'Small caption under the stack' },
    },
    {
      name: 'processSteps',
      type: 'array',
      label: 'How it works',
      fields: [
        { name: 'title', type: 'text', label: 'Title', required: true, localized: true },
        { name: 'description', type: 'textarea', label: 'Description', localized: true },
      ],
    },
    { name: 'designFocus', type: 'textarea', label: 'Design focus', localized: true },
    { name: 'body', type: 'richText', label: 'Body', localized: true },
    { name: 'gallery', type: 'upload', label: 'Gallery', relationTo: 'media', hasMany: true },
    {
      name: 'isFeatured',
      type: 'checkbox',
      label: 'Featured',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    orderField(),
    visibilityField(),
  ],
  hooks: revalidateBySlug(tags.project, tags.projects),
}
