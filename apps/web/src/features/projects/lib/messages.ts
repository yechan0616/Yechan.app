import type { Locale, Project } from '@yechan/cms-types'

type Status = NonNullable<Project['status']>

const messages = {
  en: {
    backToProjects: 'Back to projects',
    status: {
      'in-progress': 'In progress',
      completed: 'Completed',
      maintained: 'Maintained',
      archived: 'Archived',
    } satisfies Record<Status, string>,
    filter: { label: 'Filter by status', all: 'All' },
    empty: {
      title: 'No projects yet.',
      description: 'New work will appear here when it is published.',
    },
    filteredEmpty: {
      title: 'No projects in this category.',
      description: 'Choose another status to see more work.',
    },
    detail: {
      info: 'Project info',
      period: 'Period',
      scope: 'Scope',
      source: 'Source',
      website: 'Website',
      notSpecified: 'Not specified',
      present: 'Present',
      noSource: 'Repository link not provided',
      overview: 'Overview',
      skills: 'Skills',
      noSkills: 'Implementation not specified',
      process: 'How it works',
      designFocus: 'Design focus',
    },
    notFound: {
      title: 'Project not found',
      description: 'This project doesn’t exist or is no longer available.',
      code: '404',
      hint: 'Check the URL or return to all projects.',
      action: 'View all projects',
    },
  },
} as const

export type ProjectMessages = (typeof messages)[Locale]

export const getProjectMessages = (locale: Locale): ProjectMessages => messages[locale]
