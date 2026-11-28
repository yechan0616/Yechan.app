'use client'

import styled from '@emotion/styled'

import type { AppTheme } from '@yechan/theme'

type Gap = keyof AppTheme['space']

export const Wrapper = styled.div<{ $gap: Gap; $direction: 'row' | 'column' }>`
  display: flex;
  flex-direction: ${({ $direction }) => $direction};
  gap: ${({ theme, $gap }) => theme.space[$gap]};
`
