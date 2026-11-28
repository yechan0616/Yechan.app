import type { Access } from 'payload'

export const visibleOrLoggedIn: Access = ({ req }) => {
  if (req.user) return true
  return { isVisible: { equals: true } }
}

export const publishedVisibleOrLoggedIn: Access = ({ req }) => {
  if (req.user) return true
  return { _status: { equals: 'published' }, isVisible: { equals: true } }
}
