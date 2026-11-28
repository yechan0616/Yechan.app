import { getFieldsToSign, jwtSign, type PayloadRequest } from 'payload'
import { addSessionToUser, generatePayloadCookie } from 'payload/shared'

import type { User } from '@yechan/cms-types'

// Mirrors Payload's login operation so the default cookie auth handles later requests
export const issueSessionCookie = async (req: PayloadRequest, user: User) => {
  const { payload } = req
  const collectionConfig = payload.collections.users.config
  const { sid } = await addSessionToUser({ collectionConfig, payload, req, user })

  const { token } = await jwtSign({
    fieldsToSign: getFieldsToSign({ collectionConfig, email: user.email, sid, user }),
    secret: payload.secret,
    tokenExpiration: collectionConfig.auth.tokenExpiration,
  })

  return generatePayloadCookie({
    collectionAuthConfig: collectionConfig.auth,
    cookiePrefix: payload.config.cookiePrefix,
    token,
  })
}
