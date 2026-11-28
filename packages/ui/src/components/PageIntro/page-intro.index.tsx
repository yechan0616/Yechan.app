import * as S from './page-intro.styled'

type Props = {
  title: string
  description?: string | null
  aside?: React.ReactNode
}

export function PageIntro({ title, description, aside }: Props) {
  return (
    <S.Root>
      <S.TitleRow>
        <S.Title>{title}</S.Title>
        {aside && <S.Aside>{aside}</S.Aside>}
      </S.TitleRow>
      {description && <S.Description>{description}</S.Description>}
    </S.Root>
  )
}
