import { Inter } from 'next/font/google'
import { notFound } from 'next/navigation'

import { EmotionRegistry, GlobalStyles, MotionProvider } from '@yechan/ui'
import { isLocale, locales } from '@yechan/cms-types'

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

const NO_SCRIPT_REVEAL =
  '[style*="opacity:0"]{opacity:1!important;transform:none!important;filter:none!important}'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export const generateStaticParams = () => locales.map((locale) => ({ locale }))

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return (
    <html lang={locale} className={inter.variable}>
      <body>
        <noscript>
          <style>{NO_SCRIPT_REVEAL}</style>
        </noscript>
        <EmotionRegistry>
          <GlobalStyles />
          <MotionProvider>{children}</MotionProvider>
        </EmotionRegistry>
      </body>
    </html>
  )
}
