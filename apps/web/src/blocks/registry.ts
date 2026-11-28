import type { Page } from '@yechan/cms-types'

import { Contact } from './Contact/contact.index'
import { Hero } from './Hero/hero.index'
import { Overview } from './Overview/overview.index'
import { PageIntro } from './PageIntro/page-intro.index'
import { ProjectList } from './ProjectList/project-list.index'
import { RichText } from './RichText/rich-text.index'
import { Timeline } from './Timeline/timeline.index'
import type { BlockProps } from './types'

export type Block = NonNullable<Page['layout']>[number]
type BlockType = Block['blockType']

export const blockRegistry: {
  [K in BlockType]: React.ComponentType<BlockProps<Extract<Block, { blockType: K }>>>
} = {
  hero: Hero,
  pageIntro: PageIntro,
  overview: Overview,
  richText: RichText,
  contact: Contact,
  projectList: ProjectList,
  timeline: Timeline,
}
