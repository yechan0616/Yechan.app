'use client'

import styled from '@emotion/styled'

export const Root = styled.p`
  color: ${({ theme }) => theme.color.text.tertiary};
  font-size: ${({ theme }) => theme.font.size.sm};
  line-height: ${({ theme }) => theme.font.lineHeight.label};

  ${({ theme }) => theme.mq.md} {
    flex-shrink: 0;
    width: ${({ theme }) => theme.size.column.label};
    text-align: right;
  }
`
