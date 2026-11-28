'use client'

import styled from '@emotion/styled'

export const Text = styled.p`
  color: ${({ theme }) => theme.color.text.secondary};
  line-height: ${({ theme }) => theme.font.lineHeight.body};
  text-wrap: pretty;
  white-space: pre-line;

  a {
    text-decoration: underline;
    text-underline-position: from-font;
    transition: color 0.2s;
  }

  a:hover {
    color: ${({ theme }) => theme.color.text.primary};
  }
`
