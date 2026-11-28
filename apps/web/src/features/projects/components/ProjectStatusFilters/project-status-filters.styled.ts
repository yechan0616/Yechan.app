'use client'

import styled from '@emotion/styled'
import Link from 'next/link'

export const Root = styled.nav`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  column-gap: ${({ theme }) => theme.space[6]};
  min-height: ${({ theme }) => theme.space[9]};
`

export const Filter = styled(Link, {
  shouldForwardProp: (prop) => !prop.startsWith('$'),
})<{ $isSelected: boolean }>`
  display: inline-flex;
  align-items: center;
  min-height: ${({ theme }) => theme.space[9]};
  padding: ${({ theme }) => theme.space[1]} 0;
  color: ${({ theme, $isSelected }) =>
    $isSelected ? theme.color.text.primary : theme.color.text.tertiary};
  font-size: ${({ theme }) => theme.font.size.sm};
  font-weight: ${({ theme, $isSelected }) =>
    $isSelected ? theme.font.weight.medium : theme.font.weight.regular};
  line-height: ${({ theme }) => theme.font.lineHeight.label};
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.color.text.primary};
  }
`

export const Indicator = styled.span`
  position: absolute;
  bottom: ${({ theme }) => theme.space[2]};
  left: 0;
  height: 1px;
  background: ${({ theme }) => theme.color.text.primary};
  opacity: 0;
  pointer-events: none;

  &[data-ready='true'] {
    opacity: 1;
    transition:
      transform ${({ theme }) => theme.animation.duration.base}s
        cubic-bezier(${({ theme }) => theme.animation.ease.join(', ')}),
      width ${({ theme }) => theme.animation.duration.base}s
        cubic-bezier(${({ theme }) => theme.animation.ease.join(', ')});
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none !important;
  }
`
