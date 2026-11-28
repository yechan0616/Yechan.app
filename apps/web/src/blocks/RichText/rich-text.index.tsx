import type { RichTextBlock } from '@yechan/cms-types'
import { Container } from '@yechan/ui'

import { RichTextContent } from 'shared/ui/RichTextContent/rich-text-content.index'

import * as S from './rich-text.styled'

export function RichText({ heading, content, anchorId }: RichTextBlock) {
  return (
    <S.Wrapper id={anchorId ?? undefined}>
      <Container>
        {heading && <S.Heading>{heading}</S.Heading>}
        <RichTextContent data={content} />
      </Container>
    </S.Wrapper>
  )
}
