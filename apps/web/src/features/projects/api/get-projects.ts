import 'server-only'

import { tags, type Locale, type Project } from '@yechan/cms-types'

import { cmsFetch } from 'shared/lib/cms/client'
import { listQuery } from 'shared/lib/cms/list-query'
import { sortByIds } from 'shared/lib/cms/relation'

type Options = {
  featured?: boolean
  limit?: number | null
}

const fetchProjects = (query: Record<string, string | number | boolean | undefined>) =>
  cmsFetch<{ docs: Project[] }>('/api/projects', {
    query: { sort: 'order', depth: 2, ...query },
    tags: [tags.projects, tags.skills, tags.media],
  }).then((data) => data.docs)

export const getProjects = (locale: Locale, { featured, limit }: Options = {}) =>
  fetchProjects({
    locale,
    'where[isFeatured][equals]': featured || undefined,
    ...listQuery(limit),
  })

export const getProjectsByIds = async (ids: number[], locale: Locale) => {
  if (!ids.length) return []
  const docs = await fetchProjects({ locale, 'where[id][in]': ids.join(','), pagination: false })
  return sortByIds(docs, ids)
}

export const getProjectBySlug = async (slug: string, locale: Locale) => {
  const data = await cmsFetch<{ docs: Project[] }>('/api/projects', {
    query: { locale, depth: 2, limit: 1, 'where[slug][equals]': slug },
    tags: [tags.project(slug), tags.projects, tags.skills, tags.media],
  })
  return data.docs[0] ?? null
}
