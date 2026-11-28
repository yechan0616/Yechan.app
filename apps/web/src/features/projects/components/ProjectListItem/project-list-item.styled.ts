'use client'

import styled from '@emotion/styled'
import { motion } from 'framer-motion'

export const Root = styled(motion.li)`
  display: flex;
  flex-direction: column;

  ${({ theme }) => theme.mq.md} {
    flex-direction: row;
    gap: ${({ theme }) => theme.space[6]};
  }
`
