import { yearOf } from 'shared/lib/format-date'

type Dated = { date?: string | null }

export const groupByYear = <T extends Dated>(items: T[]) => {
  const groups = new Map<string, T[]>()
  for (const item of items) {
    const year = yearOf(item.date) ?? ''
    const group = groups.get(year)
    if (group) group.push(item)
    else groups.set(year, [item])
  }
  return [...groups].map(([year, list]) => ({ year, items: list }))
}
