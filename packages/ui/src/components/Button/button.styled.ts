'use client'

import styled from '@emotion/styled'

export type ButtonVariant = 'solid' | 'ghost'

export const Root = styled.button<{ $variant: ButtonVariant }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  padding: ${({ theme }) => `${theme.space[2]} ${theme.space[4]}`};
  border: 1px solid ${({ theme }) => theme.color.border.strong};
  border-radius: ${({ theme }) => theme.radius.full};
  background: ${({ theme, $variant }) =>
    $variant === 'solid' ? theme.color.text.primary : 'transparent'};
  color: ${({ theme, $variant }) =>
    $variant === 'solid' ? theme.color.text.inverse : theme.color.text.primary};
  font-size: ${({ theme }) => theme.font.size.sm};
  font-weight: ${({ theme }) => theme.font.weight.medium};
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.8;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.4;
  }
`
