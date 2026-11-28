import { revalidateTag } from 'next/cache'
import { NextResponse, type NextRequest } from 'next/server'

import { env } from 'shared/lib/env'

export async function POST(request: NextRequest) {
  if (request.headers.get('x-revalidate-secret') !== env.revalidateSecret) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }

  const body = (await request.json().catch(() => null)) as { tags?: unknown } | null
  const tags = Array.isArray(body?.tags) ? body.tags.filter((tag) => typeof tag === 'string') : []
  if (tags.length === 0) return NextResponse.json({ ok: false }, { status: 400 })

  tags.forEach((tag) => revalidateTag(tag, { expire: 0 }))
  return NextResponse.json({ ok: true, tags })
}
