import { breakpoint } from './tokens/breakpoint'
import { color } from './tokens/color'
import { radius } from './tokens/radius'
import { space } from './tokens/space'
import { font } from './tokens/typography'
import { zIndex } from './tokens/z-index'

const mq = {
  sm: `@media (min-width: ${breakpoint.sm}px)`,
  md: `@media (min-width: ${breakpoint.md}px)`,
  lg: `@media (min-width: ${breakpoint.lg}px)`,
  xl: `@media (min-width: ${breakpoint.xl}px)`,
} as const

export const theme = { color, font, space, radius, breakpoint, mq, zIndex } as const

export type AppTheme = typeof theme
