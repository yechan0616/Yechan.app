'use client'

import { useEffect, useState } from 'react'
import { Button, toast, useAuth, useDocumentInfo } from '@payloadcms/ui'
import { startRegistration } from '@simplewebauthn/browser'

import type { Passkey } from '@yechan/cms-types'

import { errorMessage, postJson } from '../../passkey/request'

type Options = Parameters<typeof startRegistration>[0]['optionsJSON']

const RECOMMENDED_COUNT = 2

const fetchPasskeys = async (userId: number | string) => {
  const res = await fetch(`/api/passkeys?where[user][equals]=${userId}&depth=0&limit=50`, {
    credentials: 'include',
  })
  if (!res.ok) throw new Error('Passkeys could not be loaded.')
  const data: { docs?: Passkey[] } = await res.json()
  return data.docs ?? []
}

const formatDate = (value?: string | null) =>
  value ? new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(value)) : '—'

export function PasskeyManager() {
  const { id } = useDocumentInfo()
  const { user } = useAuth()
  const isOwnAccount = Boolean(user && id !== undefined && String(id) === String(user.id))

  const [passkeys, setPasskeys] = useState<Passkey[]>([])
  const [name, setName] = useState('')
  const [isBusy, setIsBusy] = useState(false)
  const [version, setVersion] = useState(0)
  const reload = () => setVersion((value) => value + 1)

  useEffect(() => {
    if (!isOwnAccount || id === undefined) return
    let isCurrent = true
    fetchPasskeys(id)
      .then((docs) => isCurrent && setPasskeys(docs))
      .catch((caught) => toast.error(errorMessage(caught)))
    return () => {
      isCurrent = false
    }
  }, [id, isOwnAccount, version])

  if (!isOwnAccount) return null

  const handleAdd = async () => {
    setIsBusy(true)
    try {
      const optionsJSON = await postJson<Options>('/api/passkey/register/options')
      const response = await startRegistration({ optionsJSON })
      await postJson('/api/passkey/register/verify', { response, name })
      setName('')
      reload()
      toast.success('Passkey added.')
    } catch (caught) {
      toast.error(errorMessage(caught))
    } finally {
      setIsBusy(false)
    }
  }

  const handleRemove = async (passkey: Passkey) => {
    if (!window.confirm(`Remove "${passkey.name ?? 'Passkey'}"?`)) return
    const res = await fetch(`/api/passkeys/${passkey.id}`, {
      method: 'DELETE',
      credentials: 'include',
    })
    if (!res.ok) return toast.error('Passkey could not be removed.')
    reload()
    toast.success('Passkey removed.')
  }

  return (
    <div className='field-type'>
      <label className='field-label'>Passkeys</label>
      {passkeys.length < RECOMMENDED_COUNT && (
        <p role='status'>
          Register at least {RECOMMENDED_COUNT} passkeys (for example a phone and a laptop) so you
          can still sign in if one device is lost.
        </p>
      )}
      {passkeys.length > 0 && (
        <ul>
          {passkeys.map((passkey) => (
            <li key={passkey.id}>
              <strong>{passkey.name ?? 'Passkey'}</strong> · added {formatDate(passkey.createdAt)}
              {' · '}last used {formatDate(passkey.lastUsedAt)}{' '}
              <Button buttonStyle='secondary' size='small' onClick={() => handleRemove(passkey)}>
                Remove
              </Button>
            </li>
          ))}
        </ul>
      )}
      <div className='field-type text'>
        <input
          type='text'
          value={name}
          placeholder='Name (e.g. MacBook, iPhone)'
          aria-label='Passkey name'
          onChange={(event) => setName(event.target.value)}
        />
      </div>
      <Button buttonStyle='primary' disabled={isBusy} onClick={handleAdd}>
        Add passkey
      </Button>
    </div>
  )
}
