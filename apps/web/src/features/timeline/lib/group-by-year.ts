import { yearOf } from 'shared/lib/format-date'

type Dated = { date?: string | null; order?: number | null }

const byOrder = (a: Dated, b: Dated) => (a.order ?? Infinity) - (b.order ?? Infinity)

export const groupByYear = <T extends Dated>(items: T[]) => {
  const groups = new Map<string, T[]>()
  for (const item of items) {
    const year = yearOf(item.date) ?? ''
    const group = groups.get(year)
    if (group) group.push(item)
    else groups.set(year, [item])
  }
  return [...groups].map(([year, list]) => ({ year, items: list.sort(byOrder) }))
}
