import type { PageIntroBlock } from '@yechan/cms-types'
import { BackLink, PageIntro as Intro } from '@yechan/ui'

import type { BlockProps } from '../types'

import * as S from './page-intro.styled'

export function PageIntro({
  locale,
  anchorId,
  backLabel,
  backHref,
  title,
  description,
}: BlockProps<PageIntroBlock>) {
  const path = backHref && backHref !== '/' ? backHref : ''

  return (
    <S.Root id={anchorId ?? undefined}>
      {backLabel && <BackLink href={`/${locale}${path}`}>{backLabel}</BackLink>}
      <Intro title={title} description={description} />
    </S.Root>
  )
}
