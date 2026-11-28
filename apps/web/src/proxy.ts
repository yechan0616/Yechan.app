import { NextResponse, type NextRequest } from 'next/server'

import { isLocale } from '@yechan/cms-types'

import { detectLocale, LOCALE_COOKIE } from 'shared/lib/locale/detect-locale'

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const [first = ''] = pathname.split('/').filter(Boolean)
  if (isLocale(first)) return NextResponse.next()

  const locale = detectLocale(
    request.cookies.get(LOCALE_COOKIE)?.value,
    request.headers.get('accept-language'),
  )
  const url = request.nextUrl.clone()
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`
  url.search = search

  const response = NextResponse.redirect(url, 307)
  response.headers.set('Vary', 'Accept-Language, Cookie')
  return response
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
}
