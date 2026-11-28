import * as S from './section.styled'

type Props = {
  children: React.ReactNode
  id?: string
  heading?: string | null
  layout?: S.SectionLayout
}

export function Section({ children, id, heading, layout = 'stack' }: Props) {
  return (
    <S.Wrapper id={id} $layout={layout}>
      {heading && <S.Heading>{heading}</S.Heading>}
      <S.Body>{children}</S.Body>
    </S.Wrapper>
  )
}
