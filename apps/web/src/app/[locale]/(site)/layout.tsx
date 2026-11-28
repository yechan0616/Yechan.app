import { notFound } from 'next/navigation'

import { Container } from '@yechan/ui'
import { isLocale } from '@yechan/cms-types'

import { buildSiteMetadata } from 'features/pages'
import { getSiteSettings } from 'features/site-settings/api'
import { env } from 'shared/lib/env'

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  return buildSiteMetadata(await getSiteSettings(locale), env.siteUrl)
}

export default async function SiteLayout({ children, params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return (
    <main>
      <Container>{children}</Container>
    </main>
  )
}
