import type { Timeline } from '@yechan/cms-types'

import { yearOf } from 'shared/lib/format-date'

const byOrder = (a: Timeline, b: Timeline) => (a.order ?? Infinity) - (b.order ?? Infinity)

export const groupByYear = (items: Timeline[]) => {
  const groups = new Map<string, Timeline[]>()
  items.forEach((item) => {
    const year = yearOf(item.date) ?? ''
    groups.set(year, [...(groups.get(year) ?? []), item])
  })
  return [...groups].map(([year, list]) => ({ year, items: [...list].sort(byOrder) }))
}
