'use client'

import styled from '@emotion/styled'

export const Root = styled.li`
  display: flex;
  flex-direction: column;

  ${({ theme }) => theme.mq.md} {
    flex-direction: row;
    gap: ${({ theme }) => theme.space[4]};
  }
`

export const Category = styled.p`
  order: -1;
  color: ${({ theme }) => theme.color.text.tertiary};
  font-size: ${({ theme }) => theme.font.size.xs};
  line-height: ${({ theme }) => theme.font.lineHeight.title};

  ${({ theme }) => theme.mq.md} {
    order: 0;
    flex-shrink: 0;
    width: ${({ theme }) => theme.size.column.category};
    line-height: ${({ theme }) => theme.font.lineHeight.label};
    text-align: right;
  }
`
