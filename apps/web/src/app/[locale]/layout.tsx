import { notFound } from 'next/navigation'

import { isLocale, locales } from '@yechan/cms-types'
import { EmotionRegistry, GlobalStyles } from '@yechan/ui'

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export const generateStaticParams = () => locales.map((locale) => ({ locale }))

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return (
    <html lang={locale}>
      <body>
        <EmotionRegistry>
          <GlobalStyles />
          {children}
        </EmotionRegistry>
      </body>
    </html>
  )
}
