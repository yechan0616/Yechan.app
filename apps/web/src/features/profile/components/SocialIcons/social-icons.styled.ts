'use client'

import styled from '@emotion/styled'
import { m } from 'framer-motion'

export const List = styled.ul`
  display: flex;
  gap: ${({ theme }) => theme.space[3]};
  margin: 0;
  padding: 0;
  list-style: none;

  ${({ theme }) => theme.mq.md} {
    position: fixed;
    left: ${({ theme }) => theme.space[6]};
    bottom: ${({ theme }) => theme.space[6]};
    z-index: ${({ theme }) => theme.zIndex.header};
  }
`

export const Item = styled(m.li)``

export const Link = styled(m.a)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${({ theme }) => theme.size.touch};
  height: ${({ theme }) => theme.size.touch};
  border: 1px solid ${({ theme }) => theme.color.border.default};
  border-radius: ${({ theme }) => theme.radius.full};
  background: ${({ theme }) => theme.color.bg.base};
  color: ${({ theme }) => theme.color.text.tertiary};
  transition:
    color 0.2s,
    background-color 0.2s,
    border-color 0.2s;

  &:hover,
  &:focus-visible {
    color: ${({ theme }) => theme.color.text.inverse};
    background: ${({ theme }) => theme.color.text.primary};
    border-color: ${({ theme }) => theme.color.text.primary};
  }

  svg {
    width: ${({ theme }) => theme.space[5]};
    height: ${({ theme }) => theme.space[5]};
  }
`
