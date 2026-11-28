'use client'

import styled from '@emotion/styled'

export const Text = styled.p`
  color: ${({ theme }) => theme.color.text.secondary};
  line-height: ${({ theme }) => theme.font.lineHeight.loose};
  text-wrap: pretty;

  ${({ theme }) => theme.mq.md} {
    line-height: ${({ theme }) => theme.font.lineHeight.body};
  }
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
