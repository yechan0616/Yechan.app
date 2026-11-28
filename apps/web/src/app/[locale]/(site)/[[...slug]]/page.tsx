import { notFound } from 'next/navigation'

import { isLocale } from '@yechan/cms-types'

import { RenderBlocks } from 'blocks/render-blocks'
import { getPageBySlug } from 'features/pages/api'

type Props = {
  params: Promise<{ locale: string; slug?: string[] }>
}

export const generateStaticParams = async () => []

export default async function Page({ params }: Props) {
  const { locale, slug = ['home'] } = await params
  if (!isLocale(locale)) notFound()

  const page = await getPageBySlug(slug.join('/'), locale)
  if (!page) notFound()

  return <RenderBlocks blocks={page.layout} locale={locale} />
}
