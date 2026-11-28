'use client'

import styled from '@emotion/styled'

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${({ theme }) => theme.space[12]};
  width: 100%;
  max-width: calc(${({ theme }) => `${theme.size.content} + ${theme.space[6]} * 2`});
  margin: 0 auto;
  padding: ${({ theme }) => `${theme.space[12]} ${theme.space[5]} ${theme.space[16]}`};

  ${({ theme }) => theme.mq.md} {
    padding: ${({ theme }) => `${theme.space[32]} ${theme.space[6]} ${theme.space[16]}`};
  }
`
