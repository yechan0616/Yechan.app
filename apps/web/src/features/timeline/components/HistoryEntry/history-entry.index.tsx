import { Summary } from '@yechan/ui'

import * as S from './history-entry.styled'

type Props = {
  title: string
  description?: string | null
  category?: string | null
}

export function HistoryEntry({ title, description, category }: Props) {
  return (
    <S.Root>
      <Summary title={title} description={description} />
      {category && <S.Category>{category}</S.Category>}
    </S.Root>
  )
}
