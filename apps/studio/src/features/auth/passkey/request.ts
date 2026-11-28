export const postJson = async <T>(path: string, body?: unknown): Promise<T> => {
  const res = await fetch(path, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error ?? 'Something went wrong. Try again.')
  return data as T
}

export const errorMessage = (error: unknown) => {
  if (error instanceof Error && error.name === 'NotAllowedError') return 'Cancelled.'
  return error instanceof Error ? error.message : 'Something went wrong. Try again.'
}
