import { fallbackLocale, isLocale, type Locale } from '@yechan/cms-types'

export const LOCALE_COOKIE = 'NEXT_LOCALE'

const fromAcceptLanguage = (header: string | null) => {
  if (!header) return null

  const ranked = header
    .split(',')
    .map((part) => {
      const [tag = '', q] = part.trim().split(';q=')
      return { lang: tag.toLowerCase().split('-')[0] ?? '', q: q ? Number(q) : 1 }
    })
    .sort((a, b) => b.q - a.q)

  return ranked.find(({ lang }) => isLocale(lang))?.lang as Locale | undefined
}

export const detectLocale = (cookie: string | undefined, acceptLanguage: string | null): Locale => {
  if (cookie && isLocale(cookie)) return cookie
  return fromAcceptLanguage(acceptLanguage) ?? fallbackLocale
}
