import { notFound } from 'next/navigation'

import { isLocale } from '@yechan/cms-types'

import { RenderBlocks } from 'blocks/render-blocks'
import { buildPageMetadata } from 'features/pages'
import { getPageBySlug } from 'features/pages/api'
import { SocialIcons } from 'features/profile'

type Props = {
  params: Promise<{ locale: string; slug?: string[] }>
}

export const generateStaticParams = async () => []

const resolve = async ({ params }: Props) => {
  const { locale, slug = ['home'] } = await params
  if (!isLocale(locale)) return null
  const page = await getPageBySlug(slug.join('/'), locale)
  return page ? { page, locale, isHome: slug.join('/') === 'home' } : null
}

export async function generateMetadata(props: Props) {
  const result = await resolve(props)
  return result ? buildPageMetadata(result.page, result.locale) : {}
}

export default async function Page(props: Props) {
  const result = await resolve(props)
  if (!result) notFound()

  return (
    <>
      <RenderBlocks blocks={result.page.layout} locale={result.locale} />
      {result.isHome && <SocialIcons locale={result.locale} />}
    </>
  )
}
