export const locales = ['ko', 'en'] as const

export type Locale = (typeof locales)[number]

export const contentLocale: Locale = 'ko'

export const fallbackLocale: Locale = 'en'

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value)
