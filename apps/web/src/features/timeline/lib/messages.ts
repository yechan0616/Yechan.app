import type { Locale, Timeline } from '@yechan/cms-types'

type Type = NonNullable<Timeline['type']>

const types = {
  en: {
    work: 'Experience',
    education: 'Education',
    award: 'Award',
    hackathon: 'Hackathon',
    competition: 'Competition',
    certification: 'Certification',
    project: 'Project',
    activity: 'Community',
    learning: 'Learning',
    milestone: 'Milestone',
    other: 'Other',
  },
} as const satisfies Record<Locale, Record<Type, string>>

export const getTimelineTypeLabel = (type: Timeline['type'], locale: Locale) =>
  type ? types[locale][type] : null
