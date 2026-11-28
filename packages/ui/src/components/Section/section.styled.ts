'use client'

import { css } from '@emotion/react'
import styled from '@emotion/styled'

export type SectionLayout = 'stack' | 'aside'

export const Wrapper = styled.section<{ $layout: SectionLayout }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[4]};
  min-width: 0;
  scroll-margin-top: ${({ theme }) => theme.space[16]};

  ${({ theme, $layout }) =>
    $layout === 'aside' &&
    css`
      gap: ${theme.space[3]};

      ${theme.mq.md} {
        flex-direction: row;
        gap: ${theme.space[6]};

        & > h2 {
          flex-shrink: 0;
          width: ${theme.size.column.label};
        }
      }
    `}
`

export const Heading = styled.h2`
  color: ${({ theme }) => theme.color.text.tertiary};
  font-size: ${({ theme }) => theme.font.size.sm};
  font-weight: ${({ theme }) => theme.font.weight.regular};
  line-height: ${({ theme }) => theme.font.lineHeight.label};
`

export const Body = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[4]};
  min-width: 0;
`
