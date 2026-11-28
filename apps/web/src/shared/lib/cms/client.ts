import 'server-only'

import { env } from 'shared/lib/env'

type Query = Record<string, string | number | boolean | undefined>

type Options = {
  query?: Query
  tags: string[]
}

export class CmsError extends Error {
  constructor(
    readonly status: number,
    path: string,
  ) {
    super(`CMS request failed: ${status} ${path}`)
  }
}

const toSearch = (query: Query = {}) => {
  const params = new URLSearchParams()
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined) params.set(key, String(value))
  })
  const search = params.toString()
  return search ? `?${search}` : ''
}

export async function cmsFetch<T>(path: string, { query, tags }: Options): Promise<T> {
  const res = await fetch(`${env.cmsUrl}${path}${toSearch(query)}`, {
    cache: 'force-cache',
    next: { tags },
  })
  if (!res.ok) throw new CmsError(res.status, path)
  return res.json() as Promise<T>
}
