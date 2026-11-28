const KEY = 'projects:return'

export const markReturnToList = () => {
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {}
}

export const consumeReturnToList = () => {
  try {
    const value = sessionStorage.getItem(KEY)
    sessionStorage.removeItem(KEY)
    return value === '1'
  } catch {
    return false
  }
}
