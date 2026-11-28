import type { AppTheme } from '@yechan/theme'

import * as S from './stack.styled'

type Props = {
  children: React.ReactNode
  gap?: keyof AppTheme['space']
  direction?: 'row' | 'column'
}

export function Stack({ children, gap = 4, direction = 'column' }: Props) {
  return (
    <S.Wrapper $gap={gap} $direction={direction}>
      {children}
    </S.Wrapper>
  )
}
