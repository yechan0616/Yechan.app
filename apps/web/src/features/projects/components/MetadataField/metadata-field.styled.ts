'use client'

import styled from '@emotion/styled'

export const Root = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space[4]};
  font-size: ${({ theme }) => theme.font.size.sm};
  line-height: ${({ theme }) => theme.font.lineHeight.label};
`

export const Label = styled.dt`
  flex-shrink: 0;
  width: ${({ theme }) => theme.size.column.meta};
  color: ${({ theme }) => theme.color.text.tertiary};
`

export const Value = styled.dd`
  flex: 1;
  min-width: 0;
  color: ${({ theme }) => theme.color.text.secondary};
  overflow-wrap: anywhere;

  a {
    text-decoration: underline;
    text-underline-position: from-font;
  }
`
