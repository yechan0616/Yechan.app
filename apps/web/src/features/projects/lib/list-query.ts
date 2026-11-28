export const STATUS_FILTERS = ['all', 'in-progress', 'completed'] as const

export type StatusFilter = (typeof STATUS_FILTERS)[number]

export type ListQuery = { status: StatusFilter; page: number }

export const DEFAULT_QUERY: ListQuery = { status: 'all', page: 1 }

const isStatusFilter = (value: string | null): value is StatusFilter =>
  (STATUS_FILTERS as readonly string[]).includes(value ?? '')

export const parseListQuery = (status: string | null, page: string | null) => {
  const parsedPage = Number(page)
  return {
    status: isStatusFilter(status) ? status : 'all',
    page: Number.isInteger(parsedPage) && parsedPage >= 1 ? parsedPage : 1,
  } satisfies ListQuery
}

export const toSearch = ({ status, page }: ListQuery) => {
  const params = new URLSearchParams()
  if (status !== 'all') params.set('status', status)
  if (page > 1) params.set('page', String(page))
  const search = params.toString()
  return search ? `?${search}` : ''
}
