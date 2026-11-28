export const tags = {
  page: (slug: string) => `page:${slug}`,
  pages: 'pages',
  project: (slug: string) => `project:${slug}`,
  projects: 'projects',
  skills: 'skills',
  timeline: 'timeline',
  certifications: 'certifications',
  media: 'media',
  global: (slug: string) => `global:${slug}`,
} as const
