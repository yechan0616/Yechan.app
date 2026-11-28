'use client'

import styled from '@emotion/styled'
import Link from 'next/link'

export const Grid = styled.section`
  display: grid;
  gap: ${({ theme }) => theme.space[10]};

  ${({ theme }) => theme.mq.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${({ theme }) => theme.space[6]};
  }
`

export const Column = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  row-gap: ${({ theme }) => theme.space[2]};
  min-width: 0;

  ${({ theme }) => theme.mq.md} {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: ${({ theme }) => theme.space[4]};
  }
`

export const Heading = styled.h2`
  display: flex;
  align-items: center;
  min-height: ${({ theme }) => theme.size.touch};
  color: ${({ theme }) => theme.color.text.tertiary};
  font-size: ${({ theme }) => theme.font.size.sm};
  font-weight: ${({ theme }) => theme.font.weight.regular};
  line-height: ${({ theme }) => theme.font.lineHeight.label};

  ${({ theme }) => theme.mq.md} {
    min-height: auto;
  }
`

export const Items = styled.ul`
  display: flex;
  flex-direction: column;
  grid-column: 1 / -1;
  width: 100%;
  list-style: none;

  & > li {
    padding: ${({ theme }) => theme.size.summary.padding} 0;
  }

  ${({ theme }) => theme.mq.md} {
    gap: ${({ theme }) => theme.space[4]};

    & > li {
      padding: 0;
    }
  }
`

export const ViewAll = styled(Link)`
  display: inline-flex;
  align-items: center;
  grid-row: 1;
  grid-column: 2;
  min-height: ${({ theme }) => theme.size.touch};
  padding-left: ${({ theme }) => theme.space[4]};
  color: ${({ theme }) => theme.color.text.primary};
  font-size: ${({ theme }) => theme.font.size.xs};
  line-height: ${({ theme }) => theme.font.lineHeight.caption};
  text-decoration: underline;
  text-underline-position: from-font;
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.color.text.tertiary};
  }

  ${({ theme }) => theme.mq.md} {
    min-height: auto;
    padding-left: 0;
  }
`
