'use client'

import { theme } from '@yechan/theme'
import { Summary } from '@yechan/ui'

import { ProjectStatus } from '../ProjectStatus/project-status.index'

import * as S from './project-list-item.styled'

type Props = {
  title: string
  href: string
  description?: string | null
  status?: string | null
}

const { animation } = theme

const variants = {
  hidden: { opacity: 0, y: animation.distance / 2, filter: `blur(${animation.blur / 2}px)` },
  shown: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: animation.duration.base, ease: animation.ease },
  },
}

export function ProjectListItem({ title, href, description, status }: Props) {
  return (
    <S.Root variants={variants}>
      <Summary title={title} href={href} description={description} />
      {status && <ProjectStatus label={status} />}
    </S.Root>
  )
}
