import * as S from './text.styled'

type Props = {
  children: React.ReactNode
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'strong'
  variant?: S.TextVariant
  tone?: S.TextTone
}

export function Text({ children, as = 'p', variant = 'body', tone = 'primary' }: Props) {
  return (
    <S.Root as={as} $variant={variant} $tone={tone}>
      {children}
    </S.Root>
  )
}
