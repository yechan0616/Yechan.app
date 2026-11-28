'use client'

import styled from '@emotion/styled'
import { m } from 'framer-motion'

export const Root = styled(m.li)`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: start;
  padding: ${({ theme }) => theme.size.summary.padding} 0;

  & > :first-of-type {
    grid-row: 1;
    grid-column: 1 / -1;
  }

  & > :first-of-type h3 {
    padding-right: calc(${({ theme }) => `${theme.size.column.category} + ${theme.space[4]}`});
  }

  ${({ theme }) => theme.mq.md} {
    display: flex;
    gap: ${({ theme }) => theme.space[6]};
    padding: 0;

    & > :first-of-type h3 {
      padding-right: 0;
    }
  }
`
