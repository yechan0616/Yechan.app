import 'server-only'

import { tags, type Locale, type Project } from '@yechan/cms-types'

import { cmsFetch } from 'shared/lib/cms/client'
import { listQuery } from 'shared/lib/cms/list-query'
import { sortByIds } from 'shared/lib/cms/relation'
import { selectQuery } from 'shared/lib/cms/select-query'

type Options = {
  featured?: boolean
  limit?: number | null
}

const SUMMARY_FIELDS = ['title', 'slug', 'tagline', 'status'] as const

export type ProjectSummary = Pick<Project, 'id' | (typeof SUMMARY_FIELDS)[number]>

const fetchSummaries = (query: Record<string, string | number | boolean | undefined>) =>
  cmsFetch<{ docs: ProjectSummary[] }>('/api/projects', {
    query: { sort: '_order', depth: 0, ...selectQuery(SUMMARY_FIELDS), ...query },
    tags: [tags.projects],
  }).then((data) => data.docs)

export const getProjects = (locale: Locale, { featured, limit }: Options = {}) =>
  fetchSummaries({
    locale,
    'where[isFeatured][equals]': featured || undefined,
    ...listQuery(limit),
  })

export const getProjectsByIds = async (ids: number[], locale: Locale) => {
  if (!ids.length) return []
  const docs = await fetchSummaries({ locale, 'where[id][in]': ids.join(','), pagination: false })
  return sortByIds(docs, ids)
}

export const getProjectBySlug = async (slug: string, locale: Locale) => {
  const data = await cmsFetch<{ docs: Project[] }>('/api/projects', {
    query: { locale, depth: 1, limit: 1, 'where[slug][equals]': slug },
    tags: [tags.project(slug), tags.projects, tags.skills],
  })
  return data.docs[0] ?? null
}

export const getProjectEntries = () =>
  cmsFetch<{ docs: Pick<Project, 'id' | 'slug' | 'updatedAt'>[] }>('/api/projects', {
    query: { depth: 0, pagination: false, ...selectQuery(['slug', 'updatedAt']) },
    tags: [tags.projects],
  }).then((data) => data.docs)
