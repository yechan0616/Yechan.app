'use client'

import { css, type Theme } from '@emotion/react'
import styled from '@emotion/styled'
import NextLink from 'next/link'

const item = ({ theme }: { theme: Theme }) => css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${theme.size.touch};
  height: ${theme.size.touch};
  font-size: ${theme.font.size.sm};
  line-height: ${theme.font.lineHeight.label};

  ${theme.mq.md} {
    width: ${theme.space[7]};
    height: ${theme.space[7]};
  }
`

export const Root = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space[1]};
  width: 100%;

  ${({ theme }) => theme.mq.md} {
    gap: ${({ theme }) => theme.space[4]};
  }
`

export const Link = styled(NextLink)`
  ${item}
  position: relative;
  color: ${({ theme }) => theme.color.text.tertiary};

  transition: color 0.2s;

  ${({ theme }) => theme.mq.md} {
    &::after {
      content: '';
      position: absolute;
      inset: -${({ theme }) => theme.space[2]};
    }
  }

  &:hover {
    color: ${({ theme }) => theme.color.text.primary};
  }
`

export const Current = styled.span`
  ${item}
  color: ${({ theme }) => theme.color.text.primary};
  text-decoration: underline;
  text-underline-position: from-font;
`

export const Disabled = styled.span`
  ${item}
  color: ${({ theme }) => theme.color.text.disabled};
`
