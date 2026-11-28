'use client'

import { useParams } from 'next/navigation'

import { Container, PageIntro, StatusMessage, BackLink } from '@yechan/ui'
import { defaultLocale, isLocale } from '@yechan/cms-types'

import { getMessages } from 'shared/lib/i18n/messages'

export default function NotFound() {
  const params = useParams<{ locale: string }>()
  const locale = isLocale(params.locale) ? params.locale : defaultLocale
  const messages = getMessages(locale)
  const href = `/${locale}`

  return (
    <main>
      <Container>
        <BackLink href={href}>{messages.backToHome}</BackLink>
        <PageIntro title={messages.notFound.title} />
        <StatusMessage
          title='404'
          description={messages.notFound.description}
          action={<BackLink href={href}>{messages.backToHome}</BackLink>}
        />
      </Container>
    </main>
  )
}
