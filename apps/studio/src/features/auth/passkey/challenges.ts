import type { PayloadRequest } from 'payload'
import { parseCookies } from 'payload/shared'

import type { PasskeyChallenge } from '@yechan/cms-types'

import { CHALLENGE_COOKIE, CHALLENGE_TTL_SECONDS, RATE_LIMIT_PER_MINUTE } from './config'

type ChallengeType = PasskeyChallenge['type']

export class RateLimitError extends Error {}

const isProduction = process.env.NODE_ENV === 'production'

const cookie = (value: string, maxAge: number) =>
  [
    `${CHALLENGE_COOKIE}=${value}`,
    'Path=/api/passkey',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${maxAge}`,
    isProduction && 'Secure',
  ]
    .filter(Boolean)
    .join('; ')

export const clearChallengeCookie = () => cookie('', 0)

export const clientIp = (req: PayloadRequest) =>
  req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
  req.headers.get('x-real-ip') ||
  'unknown'

export const createChallenge = async (
  req: PayloadRequest,
  { challenge, type, user }: { challenge: string; type: ChallengeType; user?: number },
) => {
  const { payload } = req
  const now = Date.now()
  const ip = clientIp(req)

  await payload.delete({
    collection: 'passkeyChallenges',
    overrideAccess: true,
    where: { expiresAt: { less_than: new Date(now).toISOString() } },
  })

  if (!user) {
    const { totalDocs } = await payload.count({
      collection: 'passkeyChallenges',
      overrideAccess: true,
      where: {
        ip: { equals: ip },
        createdAt: { greater_than: new Date(now - 60_000).toISOString() },
      },
    })
    if (totalDocs >= RATE_LIMIT_PER_MINUTE) throw new RateLimitError()
  }

  const doc = await payload.create({
    collection: 'passkeyChallenges',
    overrideAccess: true,
    data: {
      challenge,
      type,
      user,
      ip,
      expiresAt: new Date(now + CHALLENGE_TTL_SECONDS * 1000).toISOString(),
    },
  })
  return cookie(String(doc.id), CHALLENGE_TTL_SECONDS)
}

export const consumeChallenge = async (req: PayloadRequest, type: ChallengeType) => {
  const id = parseCookies(req.headers).get(CHALLENGE_COOKIE)
  if (!id) return null

  const doc = await req.payload
    .findByID({ collection: 'passkeyChallenges', id, overrideAccess: true, depth: 0 })
    .catch(() => null)
  if (!doc) return null

  await req.payload.delete({ collection: 'passkeyChallenges', id: doc.id, overrideAccess: true })

  const isValid = doc.type === type && new Date(doc.expiresAt).getTime() > Date.now()
  return isValid ? doc : null
}
