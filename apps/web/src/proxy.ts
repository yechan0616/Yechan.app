import { NextResponse, type NextRequest } from 'next/server'

import { isLocale } from '@yechan/cms-types'

import { detectLocale, LOCALE_COOKIE } from 'shared/lib/locale/detect-locale'

const REMOVED_LOCALES = ['ko']

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const [first = '', ...rest] = pathname.split('/').filter(Boolean)
  if (isLocale(first)) return NextResponse.next()

  const locale = detectLocale(
    request.cookies.get(LOCALE_COOKIE)?.value,
    request.headers.get('accept-language'),
  )
  const path = REMOVED_LOCALES.includes(first) ? rest.join('/') : pathname.slice(1)
  const url = request.nextUrl.clone()
  url.pathname = `/${locale}${path ? `/${path}` : ''}`
  url.search = search

  const response = NextResponse.redirect(url, 307)
  response.headers.set('Vary', 'Accept-Language, Cookie')
  return response
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
}
