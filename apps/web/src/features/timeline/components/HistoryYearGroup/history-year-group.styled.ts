'use client'

import styled from '@emotion/styled'

export const Root = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[3]};

  ${({ theme }) => theme.mq.md} {
    flex-direction: row;
    gap: ${({ theme }) => theme.space[6]};
  }
`

export const YearLabel = styled.h2`
  flex-shrink: 0;
  width: ${({ theme }) => theme.size.column.year};
  color: ${({ theme }) => theme.color.text.primary};
  font-size: ${({ theme }) => theme.font.size.md};
  font-weight: ${({ theme }) => theme.font.weight.medium};
  line-height: ${({ theme }) => theme.font.lineHeight.body};
`

export const Entries = styled.ul`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[6]};
  min-width: 0;
  padding-left: ${({ theme }) => theme.space[5]};
  border-left: 1px solid ${({ theme }) => theme.color.border.default};
  list-style: none;

  ${({ theme }) => theme.mq.md} {
    padding-left: ${({ theme }) => theme.space[6]};
  }
`
