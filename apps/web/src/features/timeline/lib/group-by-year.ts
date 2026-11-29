import { yearOf } from 'shared/lib/format-date'

type Dated = { date?: string | null; _order?: string | null }

const byOrder = (a: Dated, b: Dated) => ((a._order ?? '') < (b._order ?? '') ? -1 : 1)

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
