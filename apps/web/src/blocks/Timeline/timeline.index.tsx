import type { TimelineBlock } from '@yechan/cms-types'
import { FadeIn } from '@yechan/ui'

import {
  getTimelineTypeLabel,
  groupByYear,
  HistoryEntry,
  HistoryYearGroup,
} from 'features/timeline'
import { getTimeline } from 'features/timeline/api'

import type { BlockProps } from '../types'

import * as S from './timeline.styled'

export async function Timeline({ locale, anchorId, types }: BlockProps<TimelineBlock>) {
  const items = await getTimeline(locale, { types })
  if (!items.length) return null

  return (
    <S.Groups id={anchorId ?? undefined}>
      {groupByYear(items).map((group) => (
        <FadeIn key={group.year} inView>
          <HistoryYearGroup year={group.year}>
            {group.items.map((item) => (
              <HistoryEntry
                key={item.id}
                title={item.title}
                description={item.description || item.organization}
                category={getTimelineTypeLabel(item.type, locale)}
              />
            ))}
          </HistoryYearGroup>
        </FadeIn>
      ))}
    </S.Groups>
  )
}
