import type { CollectionConfig, GlobalAfterChangeHook } from 'payload'

import { tags } from '@yechan/cms-types'

import { revalidate } from 'shared/lib/revalidate'

type Hooks = NonNullable<CollectionConfig['hooks']>

export const revalidateCollection = (tag: string): Hooks => ({
  afterChange: [
    async ({ doc }) => {
      await revalidate([tag])
      return doc
    },
  ],
  afterDelete: [
    async ({ doc }) => {
      await revalidate([tag])
      return doc
    },
  ],
})

const slugsOf = (...docs: ({ slug?: unknown } | undefined)[]) => [
  ...new Set(
    docs
      .map((doc) => doc?.slug)
      .filter((slug): slug is string => typeof slug === 'string' && Boolean(slug)),
  ),
]

export const revalidateBySlug = (toTag: (slug: string) => string, listTag: string): Hooks => ({
  afterChange: [
    async ({ doc, previousDoc }) => {
      await revalidate([...slugsOf(doc, previousDoc).map(toTag), listTag])
      return doc
    },
  ],
  afterDelete: [
    async ({ doc }) => {
      await revalidate([...slugsOf(doc).map(toTag), listTag])
      return doc
    },
  ],
})

export const revalidateGlobal: GlobalAfterChangeHook = async ({ doc, global }) => {
  await revalidate([tags.global(global.slug)])
  return doc
}
