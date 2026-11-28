import type { MetadataRoute } from 'next'

import { locales } from '@yechan/cms-types'

import { getPageEntries } from 'features/pages/api'
import { getProjectEntries } from 'features/projects/api'
import { env } from 'shared/lib/env'

// Render on request so builds never need the CMS; data stays tag-cached
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, projects] = await Promise.all([getPageEntries(), getProjectEntries()])

  const paths = [
    ...pages.map((page) => ({
      path: page.slug === 'home' ? '' : `/${page.slug}`,
      updatedAt: page.updatedAt,
    })),
    ...projects.map((project) => ({
      path: `/projects/${project.slug}`,
      updatedAt: project.updatedAt,
    })),
  ]

  return locales.flatMap((locale) =>
    paths.map(({ path, updatedAt }) => ({
      url: `${env.siteUrl}/${locale}${path}`,
      lastModified: new Date(updatedAt),
    })),
  )
}
