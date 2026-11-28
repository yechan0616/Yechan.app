import * as S from './history-year-group.styled'

type Props = {
  year: string
  children: React.ReactNode
}

export function HistoryYearGroup({ year, children }: Props) {
  return (
    <S.Root>
      <S.YearLabel>{year}</S.YearLabel>
      <S.Entries>{children}</S.Entries>
    </S.Root>
  )
}
