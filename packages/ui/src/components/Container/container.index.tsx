import * as S from './container.styled'

type Props = {
  children: React.ReactNode
}

export function Container({ children }: Props) {
  return <S.Wrapper>{children}</S.Wrapper>
}
