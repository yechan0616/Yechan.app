import { env } from './env'

export async function revalidate(tags: string[]) {
  try {
    const res = await fetch(`${env.webInternalUrl}/api/revalidate`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-revalidate-secret': env.revalidateSecret,
      },
      body: JSON.stringify({ tags }),
    })
    if (!res.ok) console.error(`Revalidate failed: ${res.status}`, tags)
  } catch (error) {
    console.error('Revalidate request error', tags, error)
  }
}
