import { Fragment } from 'react'

import type { ContactBlock } from '@yechan/cms-types'
import { Section } from '@yechan/ui'

import { getProfile } from 'features/profile/api'

import type { BlockProps } from '../types'

import * as S from './contact.styled'

const PLACEHOLDER = /(\{links\}|\{email\})/

export async function Contact({
  locale,
  anchorId,
  heading,
  text,
  showEmail,
  showSocialLinks,
}: BlockProps<ContactBlock>) {
  const profile = await getProfile(locale)
  const links = showSocialLinks !== false ? (profile.socialLinks ?? []) : []
  const email = showEmail !== false ? profile.email : null

  const slots = {
    '{links}': links.map((link, index) => (
      <Fragment key={link.id ?? link.url}>
        {index > 0 && ' / '}
        <a href={link.url} target='_blank' rel='noopener noreferrer'>
          {link.label || link.type}
        </a>
      </Fragment>
    )),
    '{email}': email && <a href={`mailto:${email}`}>{email}</a>,
  }

  const template = text || '{links} {email}'

  return (
    <Section id={anchorId ?? undefined} heading={heading}>
      <S.Text>
        {template.split(PLACEHOLDER).map((part, index) => (
          <Fragment key={index}>
            {part in slots ? slots[part as keyof typeof slots] : part}
          </Fragment>
        ))}
      </S.Text>
    </Section>
  )
}
