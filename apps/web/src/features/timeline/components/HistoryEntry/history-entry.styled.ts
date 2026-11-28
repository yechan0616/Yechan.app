'use client'

import styled from '@emotion/styled'

export const Root = styled.li`
  display: flex;
  gap: ${({ theme }) => theme.space[4]};
`

export const Category = styled.p`
  flex-shrink: 0;
  width: ${({ theme }) => theme.size.column.category};
  color: ${({ theme }) => theme.color.text.tertiary};
  font-size: ${({ theme }) => theme.font.size.xs};
  line-height: ${({ theme }) => theme.font.lineHeight.label};
  text-align: right;
`
