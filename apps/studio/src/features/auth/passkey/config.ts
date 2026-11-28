import { env } from 'shared/lib/env'

const studio = new URL(env.studioUrl)

export const relyingParty = {
  name: 'Yechan Studio',
  id: studio.hostname,
  origin: studio.origin,
} as const

export const CHALLENGE_COOKIE = 'passkey_challenge'
export const CHALLENGE_TTL_SECONDS = 5 * 60
export const RATE_LIMIT_PER_MINUTE = 10
