export const listQuery = (limit?: number | null) => (limit ? { limit } : { pagination: false })
