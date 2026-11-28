'use client'

import { useParams } from 'next/navigation'

import { Container, StatusMessage, BackLink } from '@yechan/ui'
import { defaultLocale, isLocale } from '@yechan/cms-types'

import { getMessages } from 'shared/lib/i18n/messages'

export default function Error({ reset }: { reset: () => void }) {
  const params = useParams<{ locale: string }>()
  const locale = isLocale(params.locale) ? params.locale : defaultLocale
  const messages = getMessages(locale)

  return (
    <main>
      <Container>
        <BackLink href={`/${locale}`}>{messages.backToHome}</BackLink>
        <StatusMessage
          role='alert'
          title={messages.error.title}
          description={messages.error.description}
          action={<BackLink onClick={reset}>{messages.error.retry}</BackLink>}
        />
      </Container>
    </main>
  )
}
