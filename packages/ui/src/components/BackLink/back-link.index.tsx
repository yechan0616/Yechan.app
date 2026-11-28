import * as S from './back-link.styled'

type Props = {
  children: React.ReactNode
  href?: string
  onClick?: React.MouseEventHandler<HTMLElement>
}

export function BackLink({ children, href, onClick }: Props) {
  if (href)
    return (
      <S.Link href={href} onClick={onClick}>
        {children}
      </S.Link>
    )

  return (
    <S.Button type='button' onClick={onClick}>
      {children}
    </S.Button>
  )
}
