import type { ProjectListBlock } from '@yechan/cms-types'

import { getProjectMessages, ProjectResults } from 'features/projects'
import { getProjects, getProjectsByIds } from 'features/projects/api'
import { asId } from 'shared/lib/cms/relation'
import { getMessages } from 'shared/lib/i18n/messages'

import type { BlockProps } from '../types'

const DEFAULT_PAGE_SIZE = 5

export async function ProjectList({
  locale,
  source,
  projects: selected,
  pageSize,
}: BlockProps<ProjectListBlock>) {
  const projects =
    source === 'manual'
      ? await getProjectsByIds(
          (selected ?? []).map(asId).filter((id) => id !== null),
          locale,
        )
      : await getProjects(locale, { featured: source === 'featured' })

  return (
    <ProjectResults
      items={projects.map((project) => ({
        id: project.id,
        title: project.title,
        href: `/${locale}/projects/${project.slug}`,
        description: project.tagline,
        status: project.status,
      }))}
      pageSize={pageSize || DEFAULT_PAGE_SIZE}
      messages={getProjectMessages(locale)}
      pagination={getMessages(locale).pagination}
    />
  )
}
