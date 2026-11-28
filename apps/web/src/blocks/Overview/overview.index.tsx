import type { Locale, OverviewBlock } from '@yechan/cms-types'
import { Summary } from '@yechan/ui'

import { getProjects, getProjectsByIds } from 'features/projects/api'
import { getTimeline } from 'features/timeline/api'
import { asId } from 'shared/lib/cms/relation'
import { yearOf } from 'shared/lib/format-date'

import type { BlockProps } from '../types'

import * as S from './overview.styled'

type Section = NonNullable<OverviewBlock['sections']>[number]

type Item = { id: number; title: string; href?: string; description?: string | null }

const fetchItems = async (section: Section, locale: Locale): Promise<Item[]> => {
  const limit = section.limit ?? 3

  if (section.source === 'timeline') {
    const items = await getTimeline(locale, { limit, highlighted: true })
    return items.map((item) => ({
      id: item.id,
      title: item.title,
      description: [item.description || item.organization, yearOf(item.date)]
        .filter(Boolean)
        .join(' · '),
    }))
  }

  const projects =
    section.source === 'projects'
      ? await getProjectsByIds(
          (section.projects ?? []).map(asId).filter((id) => id !== null),
          locale,
        )
      : await getProjects(locale, { featured: true, limit })

  return projects.slice(0, limit).map((project) => ({
    id: project.id,
    title: project.title,
    href: `/${locale}/projects/${project.slug}`,
    description: project.tagline,
  }))
}

export async function Overview({ locale, anchorId, sections }: BlockProps<OverviewBlock>) {
  if (!sections?.length) return null

  const columns = await Promise.all(
    sections.map(async (section) => ({ section, items: await fetchItems(section, locale) })),
  )

  return (
    <S.Grid id={anchorId ?? undefined}>
      {columns.map(({ section, items }) => (
        <S.Column key={section.id ?? section.heading}>
          {section.heading && <S.Heading>{section.heading}</S.Heading>}
          {items.length > 0 && (
            <S.Items>
              {items.map((item) => (
                <li key={item.id}>
                  <Summary
                    title={item.title}
                    href={item.href}
                    description={item.description}
                    isClamped
                  />
                </li>
              ))}
            </S.Items>
          )}
          {section.viewAllLabel && section.viewAllHref && (
            <S.ViewAll href={`/${locale}${section.viewAllHref}`}>{section.viewAllLabel}</S.ViewAll>
          )}
        </S.Column>
      ))}
    </S.Grid>
  )
}
