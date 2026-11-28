'use client'

import { css, type Theme } from '@emotion/react'
import styled from '@emotion/styled'
import NextLink from 'next/link'

const item = ({ theme }: { theme: Theme }) => css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${theme.space[7]};
  height: ${theme.space[7]};
  font-size: ${theme.font.size.sm};
  line-height: ${theme.font.lineHeight.label};
`

export const Root = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space[4]};
  width: 100%;
`

export const Link = styled(NextLink)`
  ${item}
  position: relative;
  color: ${({ theme }) => theme.color.text.tertiary};

  &::after {
    content: '';
    position: absolute;
    inset: -${({ theme }) => theme.space[2]};
  }
  transition: color 0.2s;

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
