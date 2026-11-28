import type { HeroBlock } from '@yechan/cms-types'

import { getProfile } from 'features/profile/api'
import { RichTextContent } from 'shared/ui/RichTextContent/rich-text-content.index'

import type { BlockProps } from '../types'

import * as S from './hero.styled'

export async function Hero({ locale, anchorId }: BlockProps<HeroBlock>) {
  const profile = await getProfile(locale)

  return (
    <S.Root id={anchorId ?? undefined}>
      <S.DisplayName>{profile.name}</S.DisplayName>
      {profile.bio ? (
        <RichTextContent data={profile.bio} spacing='none' />
      ) : (
        profile.tagline && <S.Bio>{profile.tagline}</S.Bio>
      )}
    </S.Root>
  )
}
