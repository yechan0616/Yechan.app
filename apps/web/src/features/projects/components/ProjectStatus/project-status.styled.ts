'use client'

import styled from '@emotion/styled'

export const Root = styled.p`
  grid-row: 1;
  grid-column: 2;
  color: ${({ theme }) => theme.color.text.tertiary};
  font-size: ${({ theme }) => theme.font.size.xs};
  line-height: ${({ theme }) => theme.font.lineHeight.title};
  text-align: right;

  ${({ theme }) => theme.mq.md} {
    flex-shrink: 0;
    width: ${({ theme }) => theme.size.column.label};
    font-size: ${({ theme }) => theme.font.size.sm};
    line-height: ${({ theme }) => theme.font.lineHeight.label};
  }
`
