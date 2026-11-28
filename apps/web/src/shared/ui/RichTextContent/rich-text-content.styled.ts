'use client'

import styled from '@emotion/styled'

export const Root = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[3]};
  color: ${({ theme }) => theme.color.text.secondary};
  line-height: ${({ theme }) => theme.font.lineHeight.relaxed};

  h2,
  h3,
  h4 {
    color: ${({ theme }) => theme.color.text.primary};
    line-height: ${({ theme }) => theme.font.lineHeight.tight};
  }

  ul,
  ol {
    padding-left: ${({ theme }) => theme.space[5]};
  }

  a {
    text-decoration: underline;
    text-underline-offset: 2px;
  }

  code {
    font-family: ${({ theme }) => theme.font.family.mono};
    font-size: ${({ theme }) => theme.font.size.sm};
  }
`
