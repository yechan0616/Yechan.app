import '@emotion/react'
import type { AppTheme } from '@yechan/theme'

declare module '@emotion/react' {
  export interface Theme extends AppTheme {}
}
