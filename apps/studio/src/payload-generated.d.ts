import type { Config } from '@yechan/cms-types'

declare module 'payload' {
  export interface GeneratedTypes extends Config {}
}
