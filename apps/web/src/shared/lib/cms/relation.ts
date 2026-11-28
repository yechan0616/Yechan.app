export const asDoc = <T extends object>(value: number | T | null | undefined): T | null =>
  typeof value === 'object' && value !== null ? value : null

export const asId = (value: number | { id: number } | null | undefined) =>
  typeof value === 'object' && value !== null ? value.id : (value ?? null)

export const sortByIds = <T extends { id: number }>(docs: T[], ids: number[]) =>
  ids.map((id) => docs.find((doc) => doc.id === id)).filter((doc) => doc !== undefined)
