import type { Block } from 'payload'

import { blockBaseFields } from '../base-fields'

export const Hero: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: 'Profile intro', plural: 'Profile intros' },
  admin: { group: 'Data' },
  fields: [...blockBaseFields()],
}
