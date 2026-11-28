'use client'

import { css, type Theme } from '@emotion/react'
import styled from '@emotion/styled'
import NextLink from 'next/link'

const base = ({ theme }: { theme: Theme }) => css`
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  height: ${theme.space[8]};
  padding: 0;
  border: 0;
  background: none;
  color: ${theme.color.text.tertiary};
  font-size: ${theme.font.size.sm};
  line-height: ${theme.font.lineHeight.label};
  text-decoration: underline;
  text-underline-position: from-font;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.2s;

  &:hover {
    color: ${theme.color.text.primary};
  }
`

export const Link = styled(NextLink)`
  ${base}
`

export const Button = styled.button`
  ${base}
`
