'use client'

import styled from '@emotion/styled'

export const Metadata = styled.dl`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[2]};
`

export const Body = styled.p`
  color: ${({ theme }) => theme.color.text.secondary};
  font-size: ${({ theme }) => theme.font.size.md};
  line-height: ${({ theme }) => theme.font.lineHeight.body};
  white-space: pre-line;
`

export const Skills = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[1]};
`

export const Note = styled.p`
  color: ${({ theme }) => theme.color.text.tertiary};
  font-size: ${({ theme }) => theme.font.size.sm};
  line-height: ${({ theme }) => theme.font.lineHeight.label};
`

export const Steps = styled.ul`
  display: flex;
  flex-direction: column;
  list-style: none;

  & > li {
    padding: ${({ theme }) => theme.space[4]} 0;
    border-top: 1px solid ${({ theme }) => theme.color.border.default};
  }

  & > li:last-of-type {
    border-bottom: 1px solid ${({ theme }) => theme.color.border.default};
  }

  ${({ theme }) => theme.mq.md} {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${({ theme }) => theme.space[6]};

    & > li,
    & > li:last-of-type {
      padding: 0;
      border: 0;
    }
  }
`

export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[8]};

  ${({ theme }) => theme.mq.md} {
    gap: ${({ theme }) => theme.space[12]};
  }
`
