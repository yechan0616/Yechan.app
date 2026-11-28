'use client'

import styled from '@emotion/styled'

export const Root = styled.header`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[4]};
  font-size: ${({ theme }) => theme.font.size.md};
  line-height: ${({ theme }) => theme.font.lineHeight.body};
`

export const TitleRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => `${theme.space[1]} ${theme.space[6]}`};
`

export const Title = styled.h1`
  color: ${({ theme }) => theme.color.text.primary};
  font-size: inherit;
  font-weight: ${({ theme }) => theme.font.weight.medium};
  line-height: inherit;
`

export const Aside = styled.p`
  color: ${({ theme }) => theme.color.text.tertiary};
  font-size: ${({ theme }) => theme.font.size.sm};
  line-height: ${({ theme }) => theme.font.lineHeight.label};
`

export const Description = styled.p`
  color: ${({ theme }) => theme.color.text.secondary};
`
