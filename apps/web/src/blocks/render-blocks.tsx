import type { Locale } from '@yechan/cms-types'
import { FadeIn } from '@yechan/ui'

import { blockRegistry, type Block } from './registry'
import type { BlockProps } from './types'

const SELF_ANIMATED = new Set<Block['blockType']>(['timeline'])

type Props = {
  blocks: Block[] | null | undefined
  locale: Locale
}

export function RenderBlocks({ blocks, locale }: Props) {
  if (!blocks?.length) return null

  return blocks
    .filter((block) => block.isVisible !== false)
    .map((block, index) => {
      const Component = blockRegistry[block.blockType] as
        React.ComponentType<BlockProps<Block>> | undefined
      if (!Component) return null
      if (SELF_ANIMATED.has(block.blockType))
        return <Component key={block.id} {...block} locale={locale} />
      return (
        <FadeIn key={block.id} index={index}>
          <Component {...block} locale={locale} />
        </FadeIn>
      )
    })
}
