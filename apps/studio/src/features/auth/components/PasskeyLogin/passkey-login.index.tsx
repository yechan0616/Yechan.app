'use client'

import { useState } from 'react'
import { Button } from '@payloadcms/ui'
import { startAuthentication } from '@simplewebauthn/browser'

import { errorMessage, postJson } from '../../passkey/request'

type Options = Parameters<typeof startAuthentication>[0]['optionsJSON']

const redirectTarget = () => {
  const target = new URLSearchParams(window.location.search).get('redirect')
  return target?.startsWith('/') && !target.startsWith('//') ? target : '/'
}

export function PasskeyLogin() {
  const [isBusy, setIsBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleClick = async () => {
    setIsBusy(true)
    setError(null)
    try {
      const optionsJSON = await postJson<Options>('/api/passkey/login/options')
      const response = await startAuthentication({ optionsJSON })
      await postJson('/api/passkey/login/verify', { response })
      window.location.assign(redirectTarget())
    } catch (caught) {
      setError(errorMessage(caught))
      setIsBusy(false)
    }
  }

  return (
    <div>
      <Button buttonStyle='secondary' size='large' disabled={isBusy} onClick={handleClick}>
        Sign in with passkey
      </Button>
      {error && <p role='alert'>{error}</p>}
    </div>
  )
}
