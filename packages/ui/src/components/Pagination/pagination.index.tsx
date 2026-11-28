import * as S from './pagination.styled'

type Props = {
  current: number
  total: number
  getHref: (page: number) => string
  labels: { navigation: string; previous: string; next: string }
}

export function Pagination({ current, total, getHref, labels }: Props) {
  const pages = Array.from({ length: total }, (_, index) => index + 1)

  const step = (page: number, label: string, symbol: string) =>
    page < 1 || page > total ? (
      <S.Disabled aria-disabled='true' aria-label={label}>
        {symbol}
      </S.Disabled>
    ) : (
      <S.Link href={getHref(page)} scroll={false} aria-label={label}>
        {symbol}
      </S.Link>
    )

  return (
    <S.Root aria-label={labels.navigation}>
      {step(current - 1, labels.previous, '<')}
      {pages.map((page) =>
        page === current ? (
          <S.Current key={page} aria-current='page'>
            {page}
          </S.Current>
        ) : (
          <S.Link key={page} href={getHref(page)} scroll={false}>
            {page}
          </S.Link>
        ),
      )}
      {step(current + 1, labels.next, '>')}
    </S.Root>
  )
}
