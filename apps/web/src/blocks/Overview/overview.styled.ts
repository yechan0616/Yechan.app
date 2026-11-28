'use client'

import styled from '@emotion/styled'
import Link from 'next/link'

export const Grid = styled.section`
  display: grid;
  gap: ${({ theme }) => theme.space[12]};

  ${({ theme }) => theme.mq.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${({ theme }) => theme.space[6]};
  }
`

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.space[4]};
  min-width: 0;
`

export const Heading = styled.h2`
  color: ${({ theme }) => theme.color.text.tertiary};
  font-size: ${({ theme }) => theme.font.size.sm};
  font-weight: ${({ theme }) => theme.font.weight.regular};
  line-height: ${({ theme }) => theme.font.lineHeight.label};
`

export const Items = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[4]};
  width: 100%;
  list-style: none;
`

export const ViewAll = styled(Link)`
  color: ${({ theme }) => theme.color.text.primary};
  font-size: ${({ theme }) => theme.font.size.xs};
  line-height: ${({ theme }) => theme.font.lineHeight.caption};
  text-decoration: underline;
  text-underline-position: from-font;
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.color.text.tertiary};
  }
`
