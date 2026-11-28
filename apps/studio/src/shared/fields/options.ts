const toOptions = <T extends string>(values: readonly T[]) =>
  values.map((value) => ({ label: value, value }))

export const skillCategories = toOptions([
  'language',
  'frontend',
  'backend',
  'database',
  'mobile',
  'devops',
  'design',
  'hardware',
  'tool',
  'other',
])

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

export const linkTypes = toOptions(['website', 'github', 'article', 'video', 'other'])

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
