import type { RichTextBlock } from '@yechan/cms-types'
import { Section } from '@yechan/ui'

import { RichTextContent } from 'shared/ui/RichTextContent/rich-text-content.index'

export function RichText({ heading, content, anchorId }: RichTextBlock) {
  return (
    <Section id={anchorId ?? undefined} heading={heading}>
      <RichTextContent data={content} />
    </Section>
  )
}
