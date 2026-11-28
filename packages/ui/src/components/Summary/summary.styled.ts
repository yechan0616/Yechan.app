'use client'

import { css } from '@emotion/react'
import styled from '@emotion/styled'

export const Root = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
`

export const Title = styled.h3`
  display: flex;
  align-items: center;
  min-height: ${({ theme }) => theme.size.summary.title};
  color: ${({ theme }) => theme.color.text.primary};
  font-size: ${({ theme }) => theme.font.size.sm};
  font-weight: ${({ theme }) => theme.font.weight.regular};
  line-height: ${({ theme }) => theme.font.lineHeight.title};
  overflow-wrap: anywhere;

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
  min-height: ${({ theme }) => theme.size.summary.description};
  color: ${({ theme }) => theme.color.text.muted};
  font-size: ${({ theme }) => theme.font.size.sm};
  line-height: ${({ theme }) => theme.font.lineHeight.summary};
  text-wrap: balance;
  overflow-wrap: anywhere;

  ${({ $isClamped }) =>
    $isClamped &&
    css`
      display: -webkit-box;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
    `}
`
