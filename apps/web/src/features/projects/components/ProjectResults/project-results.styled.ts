'use client'

import styled from '@emotion/styled'
import { motion } from 'framer-motion'

export const Root = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[12]};
`

export const List = styled(motion.ul, {
  shouldForwardProp: (prop) => !prop.startsWith('$'),
})<{ $rows: number }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[6]};
  min-height: ${({ theme, $rows }) =>
    $rows
      ? `calc(${$rows} * (${theme.size.summary.title} + ${theme.size.summary.description}) + ${$rows - 1} * ${theme.space[6]})`
      : 0};
  list-style: none;
`
