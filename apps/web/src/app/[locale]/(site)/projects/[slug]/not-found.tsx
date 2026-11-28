'use client'

import { useParams } from 'next/navigation'

import { PageIntro, StatusMessage, BackLink } from '@yechan/ui'
import { defaultLocale, isLocale } from '@yechan/cms-types'

import { getProjectMessages } from 'features/projects'

export default function ProjectNotFound() {
  const params = useParams<{ locale: string }>()
  const locale = isLocale(params.locale) ? params.locale : defaultLocale
  const messages = getProjectMessages(locale)
  const href = `/${locale}/projects`

  return (
    <>
      <BackLink href={href}>{messages.backToProjects}</BackLink>
      <PageIntro title={messages.notFound.title} description={messages.notFound.description} />
      <StatusMessage
        title={messages.notFound.code}
        description={messages.notFound.hint}
        action={<BackLink href={href}>{messages.notFound.action}</BackLink>}
      />
    </>
  )
}
