'use client'

import styled from '@emotion/styled'
import { m } from 'framer-motion'

export const Root = styled(m.li)`
  display: flex;
  flex-direction: column;

  ${({ theme }) => theme.mq.md} {
    flex-direction: row;
    gap: ${({ theme }) => theme.space[6]};
  }
`
