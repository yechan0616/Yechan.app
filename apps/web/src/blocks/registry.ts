import type { Page } from '@yechan/cms-types'

import { RichText } from './RichText/rich-text.index'

type Block = NonNullable<Page['layout']>[number]
type BlockType = Block['blockType']

export const blockRegistry: {
  [K in BlockType]: React.ComponentType<Extract<Block, { blockType: K }>>
} = {
  richText: RichText,
}
