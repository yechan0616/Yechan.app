import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { tags, type Page } from '@yechan/cms-types'

import { revalidate } from 'shared/lib/revalidate'

export const revalidatePage: CollectionAfterChangeHook<Page> = async ({ doc, previousDoc }) => {
  const slugs = new Set(
    [doc.slug, previousDoc?.slug].filter((slug): slug is string => Boolean(slug)),
  )
  await revalidate([...[...slugs].map((slug) => tags.page(slug)), tags.pages])
  return doc
}

export const revalidatePageDelete: CollectionAfterDeleteHook<Page> = async ({ doc }) => {
  await revalidate([tags.page(doc.slug), tags.pages])
  return doc
}
