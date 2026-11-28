'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'

import { BackLink } from '@yechan/ui'

import { consumeReturnToList } from '../../lib/return-to-list'

type Props = {
  href: string
  label: string
}

export function BackToProjects({ href, label }: Props) {
  const router = useRouter()
  const canGoBack = useRef(false)

  useEffect(() => {
    canGoBack.current = consumeReturnToList()
  }, [])

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    if (!canGoBack.current) return
    event.preventDefault()
    router.back()
  }

  return (
    <BackLink href={href} onClick={handleClick}>
      {label}
    </BackLink>
  )
}
