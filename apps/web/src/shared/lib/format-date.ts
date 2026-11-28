import type { Locale } from '@yechan/cms-types'

type Precision = 'year' | 'month' | 'day'

const TIME_ZONE = 'Asia/Seoul'

const OPTIONS = {
  year: { year: 'numeric' },
  month: { year: 'numeric', month: 'short' },
  day: { year: 'numeric', month: 'short', day: 'numeric' },
} as const satisfies Record<Precision, Intl.DateTimeFormatOptions>

const yearFormatter = new Intl.DateTimeFormat('en', { timeZone: TIME_ZONE, year: 'numeric' })

export const yearOf = (value?: string | null) =>
  value ? yearFormatter.format(new Date(value)) : null

export const formatPeriod = (
  locale: Locale,
  start?: string | null,
  end?: string | null,
  precision?: Precision | null,
) => {
  if (!start) return null
  const formatter = new Intl.DateTimeFormat(locale, {
    timeZone: TIME_ZONE,
    ...OPTIONS[precision ?? 'year'],
  })
  if (!end) return formatter.format(new Date(start))
  return formatter.formatRange(new Date(start), new Date(end)).replace(/\s+–\s+/, '–')
}
