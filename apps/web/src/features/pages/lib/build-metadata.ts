import type { Metadata } from 'next'

import { locales, type Locale, type Page, type SiteSetting } from '@yechan/cms-types'

import { asDoc } from 'shared/lib/cms/relation'

type Seo = Page['seo'] | SiteSetting['seo']

const imageOf = (seo: Seo) => asDoc(seo?.ogImage)?.url

export const buildSiteMetadata = (settings: SiteSetting, siteUrl: string): Metadata => {
  const name = settings.siteName ?? undefined
  const image = imageOf(settings.seo)
  const favicon = asDoc(settings.favicon)?.url

  return {
    metadataBase: new URL(siteUrl),
    title: { default: settings.seo?.title ?? name ?? '', template: name ? `%s | ${name}` : '%s' },
    description: settings.seo?.description,
    openGraph: { siteName: name, images: image ? [image] : undefined },
    icons: favicon ? { icon: favicon } : undefined,
  }
}

export const buildPageMetadata = (page: Page, locale: Locale): Metadata => {
  const path = page.slug === 'home' ? '' : `/${page.slug}`
  const image = imageOf(page.seo)

  const title = page.seo?.title ?? (page.slug === 'home' ? null : page.title)
  const description = page.seo?.description

  return {
    ...(title && { title }),
    ...(description && { description }),
    ...(image && { openGraph: { images: [image] } }),
    alternates: {
      canonical: `/${locale}${path}`,
      languages: Object.fromEntries(locales.map((code) => [code, `/${code}${path}`])),
    },
  }
}
