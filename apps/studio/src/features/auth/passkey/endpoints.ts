import {
  generateAuthenticationOptions,
  generateRegistrationOptions,
  verifyAuthenticationResponse,
  verifyRegistrationResponse,
} from '@simplewebauthn/server'
import type { Endpoint, PayloadHandler, PayloadRequest } from 'payload'

import {
  clearChallengeCookie,
  consumeChallenge,
  createChallenge,
  RateLimitError,
} from './challenges'
import { relyingParty } from './config'
import { issueSessionCookie } from './session'

const json = (body: unknown, status = 200, cookies: string[] = []) => {
  const headers = new Headers({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
  cookies.forEach((cookie) => headers.append('Set-Cookie', cookie))
  return new Response(JSON.stringify(body), { status, headers })
}

const fail = (message: string, status = 400) =>
  json({ error: message }, status, [clearChallengeCookie()])

const readBody = async (req: PayloadRequest) =>
  ((await req.json?.()) ?? {}) as Record<string, unknown>

const toBase64Url = (bytes: Uint8Array) => Buffer.from(bytes).toString('base64url')
const fromBase64Url = (value: string) => new Uint8Array(Buffer.from(value, 'base64url'))

const registrationOptions: PayloadHandler = async (req) => {
  const { user, payload } = req
  if (!user) return fail('Unauthorized', 401)

  const { docs } = await payload.find({
    collection: 'passkeys',
    where: { user: { equals: user.id } },
    depth: 0,
    pagination: false,
    overrideAccess: true,
  })

  const options = await generateRegistrationOptions({
    rpName: relyingParty.name,
    rpID: relyingParty.id,
    userName: user.email,
    userID: new TextEncoder().encode(String(user.id)),
    attestationType: 'none',
    excludeCredentials: docs.map((doc) => ({ id: doc.credentialId })),
    authenticatorSelection: { residentKey: 'required', userVerification: 'preferred' },
  })

  const cookie = await createChallenge(req, {
    challenge: options.challenge,
    type: 'registration',
    user: user.id,
  })
  return json(options, 200, [cookie])
}

const registrationVerify: PayloadHandler = async (req) => {
  const { user, payload } = req
  if (!user) return fail('Unauthorized', 401)

  const body = await readBody(req)
  const challenge = await consumeChallenge(req, 'registration')
  const challengeUser = typeof challenge?.user === 'object' ? challenge.user?.id : challenge?.user
  if (!challenge || challengeUser !== user.id) return fail('Challenge expired. Try again.')

  const verification = await verifyRegistrationResponse({
    response: body.response as Parameters<typeof verifyRegistrationResponse>[0]['response'],
    expectedChallenge: challenge.challenge,
    expectedOrigin: relyingParty.origin,
    expectedRPID: relyingParty.id,
  }).catch(() => null)
  if (!verification?.verified) return fail('Passkey could not be verified.')

  const { credential } = verification.registrationInfo
  await payload.create({
    collection: 'passkeys',
    overrideAccess: true,
    data: {
      user: user.id,
      name: typeof body.name === 'string' && body.name.trim() ? body.name.trim() : 'Passkey',
      credentialId: credential.id,
      publicKey: toBase64Url(credential.publicKey),
      counter: credential.counter,
      transports: credential.transports ?? [],
    },
  })
  return json({ ok: true }, 200, [clearChallengeCookie()])
}

const authenticationOptions: PayloadHandler = async (req) => {
  const options = await generateAuthenticationOptions({
    rpID: relyingParty.id,
    userVerification: 'preferred',
  })

  try {
    const cookie = await createChallenge(req, {
      challenge: options.challenge,
      type: 'authentication',
    })
    return json(options, 200, [cookie])
  } catch (error) {
    if (error instanceof RateLimitError) return fail('Too many attempts. Wait a minute.', 429)
    throw error
  }
}

const authenticationVerify: PayloadHandler = async (req) => {
  const { payload } = req
  const body = await readBody(req)
  const response = body.response as Parameters<typeof verifyAuthenticationResponse>[0]['response']

  const challenge = await consumeChallenge(req, 'authentication')
  if (!challenge || !response?.id) return fail('Challenge expired. Try again.')

  const { docs } = await payload.find({
    collection: 'passkeys',
    where: { credentialId: { equals: response.id } },
    depth: 0,
    limit: 1,
    overrideAccess: true,
  })
  const passkey = docs[0]
  if (!passkey) return fail('This passkey is not registered.', 401)

  const verification = await verifyAuthenticationResponse({
    response,
    expectedChallenge: challenge.challenge,
    expectedOrigin: relyingParty.origin,
    expectedRPID: relyingParty.id,
    credential: {
      id: passkey.credentialId,
      publicKey: fromBase64Url(passkey.publicKey),
      counter: passkey.counter,
      transports: Array.isArray(passkey.transports) ? (passkey.transports as string[]) : undefined,
    },
  }).catch(() => null)
  if (!verification?.verified) return fail('Passkey could not be verified.', 401)

  await payload.update({
    collection: 'passkeys',
    id: passkey.id,
    overrideAccess: true,
    data: {
      counter: verification.authenticationInfo.newCounter,
      lastUsedAt: new Date().toISOString(),
    },
  })

  const userId = typeof passkey.user === 'object' ? passkey.user.id : passkey.user
  const user = await payload.findByID({ collection: 'users', id: userId, overrideAccess: true })
  const sessionCookie = await issueSessionCookie(req, user)

  return json({ ok: true }, 200, [clearChallengeCookie(), sessionCookie])
}

export const passkeyEndpoints: Endpoint[] = [
  { path: '/passkey/register/options', method: 'post', handler: registrationOptions },
  { path: '/passkey/register/verify', method: 'post', handler: registrationVerify },
  { path: '/passkey/login/options', method: 'post', handler: authenticationOptions },
  { path: '/passkey/login/verify', method: 'post', handler: authenticationVerify },
]
