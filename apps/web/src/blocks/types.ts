import type { Locale } from '@yechan/cms-types'

export type BlockProps<T> = T & { locale: Locale }
