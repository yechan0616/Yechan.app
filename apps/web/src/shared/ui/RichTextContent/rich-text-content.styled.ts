'use client'

import styled from '@emotion/styled'

export const Root = styled.div<{ $spacing: 'none' | 'md' }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme, $spacing }) => ($spacing === 'none' ? 0 : theme.space[4])};
  color: ${({ theme }) => theme.color.text.secondary};
  line-height: ${({ theme }) => theme.font.lineHeight.body};

  p {
    text-wrap: balance;
  }

  h2,
  h3,
  h4 {
    color: ${({ theme }) => theme.color.text.primary};
    font-size: ${({ theme }) => theme.font.size.md};
    font-weight: ${({ theme }) => theme.font.weight.medium};
  }

  ul,
  ol {
    padding-left: ${({ theme }) => theme.space[5]};
  }

  a {
    text-decoration: underline;
    text-underline-position: from-font;
  }

  code {
    font-family: ${({ theme }) => theme.font.family.mono};
    font-size: ${({ theme }) => theme.font.size.sm};
  }
`
