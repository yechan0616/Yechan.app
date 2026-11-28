import type { Block } from 'payload'

import { Contact } from './Contact/config'
import { Hero } from './Hero/config'
import { Overview } from './Overview/config'
import { PageIntro } from './PageIntro/config'
import { ProjectList } from './ProjectList/config'
import { RichText } from './RichText/config'
import { Timeline } from './Timeline/config'

export const blocks: Block[] = [Hero, PageIntro, Overview, RichText, Contact, ProjectList, Timeline]
