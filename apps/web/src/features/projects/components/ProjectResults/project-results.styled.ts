'use client'

import styled from '@emotion/styled'
import { m } from 'framer-motion'

export const Root = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[8]};

  ${({ theme }) => theme.mq.md} {
    gap: ${({ theme }) => theme.space[12]};
  }
`

export const Block = styled(m.div)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[12]};
`

export const List = styled(m.ul, {
  shouldForwardProp: (prop) => !prop.startsWith('$'),
})<{ $rows: number }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[2]};
  min-height: ${({ theme, $rows }) => {
    const { summary } = theme.size
    const row = `${summary.padding} * 2 + ${theme.font.lineHeight.title} + ${theme.space[1]} + ${summary.description}`
    return $rows ? `calc(${$rows} * (${row}) + ${$rows - 1} * ${theme.space[2]})` : 0
  }};
  list-style: none;

  ${({ theme }) => theme.mq.md} {
    gap: ${({ theme }) => theme.space[6]};
    min-height: ${({ theme, $rows }) =>
      $rows
        ? `calc(${$rows} * (${theme.size.summary.title} + ${theme.size.summary.description}) + ${$rows - 1} * ${theme.space[6]})`
        : 0};
  }
`
