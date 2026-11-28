'use client'

import styled from '@emotion/styled'

export const Root = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[8]};

  ${({ theme }) => theme.mq.md} {
    gap: ${({ theme }) => theme.space[12]};
  }
`
