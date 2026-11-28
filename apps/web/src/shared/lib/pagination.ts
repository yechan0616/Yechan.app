const MIN_ITEMS_FOR_PAGINATION = 6

export const paginate = (total: number, pageSize: number, page: number) => {
  const size = total < MIN_ITEMS_FOR_PAGINATION ? Math.max(total, 1) : pageSize
  const totalPages = Math.max(1, Math.ceil(total / size))
  const current = Math.min(Math.max(page, 1), totalPages)
  return { size, totalPages, current, start: (current - 1) * size, end: current * size }
}
