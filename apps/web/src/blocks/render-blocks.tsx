import type { Locale, Page } from '@yechan/cms-types'

import { blockRegistry } from './registry'

type Props = {
  blocks: Page['layout']
  locale: Locale
}

export function RenderBlocks({ blocks }: Props) {
  if (!blocks?.length) return null

  return blocks
    .filter((block) => block.isVisible !== false)
    .map((block) => {
      const Component = blockRegistry[block.blockType] as React.ComponentType<typeof block>
      return <Component key={block.id} {...block} />
    })
}
