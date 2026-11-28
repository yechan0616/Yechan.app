'use client'

import { css } from '@emotion/react'
import styled from '@emotion/styled'

export const Root = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[1]};
  min-width: 0;

  ${({ theme }) => theme.mq.md} {
    gap: 0;
  }
`

export const Title = styled.h3`
  display: flex;
  align-items: center;
  color: ${({ theme }) => theme.color.text.primary};
  font-size: ${({ theme }) => theme.font.size.sm};
  font-weight: ${({ theme }) => theme.font.weight.regular};
  line-height: ${({ theme }) => theme.font.lineHeight.title};
  overflow-wrap: anywhere;

  ${({ theme }) => theme.mq.md} {
    min-height: ${({ theme }) => theme.size.summary.title};
  }

  a {
    text-decoration: underline;
    text-underline-position: from-font;
    transition: color 0.2s;
  }

  a:hover {
    color: ${({ theme }) => theme.color.text.tertiary};
  }
`

export const Description = styled.p<{ $isClamped: boolean }>`
  color: ${({ theme }) => theme.color.text.muted};
  font-size: ${({ theme }) => theme.font.size.sm};
  line-height: ${({ theme }) => theme.font.lineHeight.summary};
  text-wrap: balance;
  overflow-wrap: anywhere;

  ${({ theme }) => theme.mq.md} {
    min-height: ${({ theme }) => theme.size.summary.description};
  }

  ${({ $isClamped }) =>
    $isClamped &&
    css`
      display: -webkit-box;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
    `}
`
