const toOptions = <T extends string>(values: readonly T[]) =>
  values.map((value) => ({ label: value, value }))

export const timelineTypes = toOptions([
  'work',
  'education',
  'award',
  'hackathon',
  'competition',
  'certification',
  'project',
  'activity',
  'learning',
  'milestone',
  'other',
])

export const projectLinkTypes = toOptions([
  'website',
  'github',
  'app-store',
  'play-store',
  'demo',
  'video',
  'article',
  'other',
])

export const socialPlatforms = toOptions([
  'github',
  'instagram',
  'linkedin',
  'x',
  'youtube',
  'blog',
  'email',
  'other',
])
