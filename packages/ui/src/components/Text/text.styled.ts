'use client'

import styled from '@emotion/styled'

export type TextVariant = 'display' | 'title' | 'body' | 'caption'
export type TextTone = 'primary' | 'secondary' | 'tertiary'

const sizeByVariant = {
  display: 'display',
  title: 'xl',
  body: 'md',
  caption: 'sm',
} as const

export const Root = styled.p<{ $variant: TextVariant; $tone: TextTone }>`
  font-size: ${({ theme, $variant }) => theme.font.size[sizeByVariant[$variant]]};
  font-weight: ${({ theme, $variant }) =>
    $variant === 'display' || $variant === 'title'
      ? theme.font.weight.bold
      : theme.font.weight.regular};
  line-height: ${({ theme, $variant }) =>
    $variant === 'body' ? theme.font.lineHeight.relaxed : theme.font.lineHeight.tight};
  color: ${({ theme, $tone }) => theme.color.text[$tone]};
`
