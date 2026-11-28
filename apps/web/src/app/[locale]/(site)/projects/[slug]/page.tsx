import { notFound } from 'next/navigation'

import { isLocale, locales } from '@yechan/cms-types'

import { ProjectDetail } from 'features/projects'
import { getProjectBySlug } from 'features/projects/api'

type Props = {
  params: Promise<{ locale: string; slug: string }>
}

export const generateStaticParams = async () => []

const resolve = async ({ params }: Props) => {
  const { locale, slug } = await params
  if (!isLocale(locale)) return null
  const project = await getProjectBySlug(slug, locale)
  return project ? { project, locale } : null
}

export async function generateMetadata(props: Props) {
  const result = await resolve(props)
  if (!result) return {}
  const { project, locale } = result
  const path = `/projects/${project.slug}`

  return {
    title: project.title,
    ...(project.tagline && { description: project.tagline }),
    alternates: {
      canonical: `/${locale}${path}`,
      languages: Object.fromEntries(locales.map((code) => [code, `/${code}${path}`])),
    },
  }
}

export default async function ProjectPage(props: Props) {
  const result = await resolve(props)
  if (!result) notFound()

  return <ProjectDetail project={result.project} locale={result.locale} />
}
