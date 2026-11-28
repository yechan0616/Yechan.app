'use client'

import styled from '@emotion/styled'

export const Wrapper = styled.section`
  padding: ${({ theme }) => theme.space[12]} 0;
`

export const Heading = styled.h2`
  margin-bottom: ${({ theme }) => theme.space[4]};
  font-size: ${({ theme }) => theme.font.size.xl};
  font-weight: ${({ theme }) => theme.font.weight.bold};
`
