import Link from 'next/link'

import * as S from './summary.styled'

type Props = {
  title: string
  href?: string
  description?: string | null
  isClamped?: boolean
}

export function Summary({ title, href, description, isClamped = false }: Props) {
  return (
    <S.Root>
      <S.Title>{href ? <Link href={href}>{title}</Link> : title}</S.Title>
      {description && <S.Description $isClamped={isClamped}>{description}</S.Description>}
    </S.Root>
  )
}
