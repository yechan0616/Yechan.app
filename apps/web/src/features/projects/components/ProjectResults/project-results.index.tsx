'use client'

import { Suspense, useEffect, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { AnimatePresence } from 'framer-motion'

import { theme } from '@yechan/theme'
import { Pagination, StatusMessage } from '@yechan/ui'

import type { Messages } from 'shared/lib/i18n/messages'
import { paginate } from 'shared/lib/pagination'

import { DEFAULT_QUERY, parseListQuery, toSearch, type ListQuery } from '../../lib/list-query'
import type { ProjectMessages } from '../../lib/messages'
import { markReturnToList } from '../../lib/return-to-list'
import { ProjectListItem } from '../ProjectListItem/project-list-item.index'
import { ProjectStatusFilters } from '../ProjectStatusFilters/project-status-filters.index'

import * as S from './project-results.styled'

type ProjectItem = {
  id: number
  title: string
  href: string
  description?: string | null
  status?: 'in-progress' | 'completed' | 'maintained' | 'archived' | null
}

type Props = {
  items: ProjectItem[]
  pageSize: number
  messages: ProjectMessages
  pagination: Messages['pagination']
}

const { animation } = theme

const leave = {
  opacity: 0,
  filter: `blur(${animation.blur / 2}px)`,
  transition: { duration: animation.duration.fast / 2, ease: animation.ease },
}

const blockVariants = { hidden: { opacity: 1 }, shown: { opacity: 1 }, exit: leave }

const listVariants = {
  hidden: { opacity: 1 },
  shown: { opacity: 1, transition: { staggerChildren: animation.stagger / 2 } },
  leave,
}

type ViewProps = Props & { query: ListQuery; pathname: string }

function ProjectResultsView({ items, pageSize, messages, pagination, query, pathname }: ViewProps) {
  const filtered =
    query.status === 'all' ? items : items.filter((item) => item.status === query.status)
  const {
    size,
    totalPages,
    current: page,
    start,
    end,
  } = paginate(filtered.length, pageSize, query.page)
  const visible = filtered.slice(start, end)
  const hrefOf = (next: ListQuery) => `${pathname}${toSearch(next)}`
  const [hasNavigated, setHasNavigated] = useState(false)

  return (
    <S.Root onClickCapture={() => setHasNavigated(true)}>
      <ProjectStatusFilters
        selected={query.status}
        label={messages.filter.label}
        getLabel={(status) => (status === 'all' ? messages.filter.all : messages.status[status])}
        getHref={(status) => hrefOf({ status, page: 1 })}
      />
      {!items.length && <StatusMessage {...messages.empty} />}
      {items.length > 0 && !filtered.length && <StatusMessage {...messages.filteredEmpty} />}
      {visible.length > 0 && (
        <AnimatePresence mode='wait' initial={false}>
          <S.Block
            key={query.status}
            variants={blockVariants}
            initial='hidden'
            animate='shown'
            exit='exit'
          >
            <AnimatePresence mode='wait' initial={hasNavigated}>
              <S.List
                key={page}
                $rows={totalPages > 1 ? size : 0}
                variants={listVariants}
                initial='hidden'
                animate='shown'
                exit='leave'
                onClick={(event) => (event.target as Element).closest('a') && markReturnToList()}
              >
                {visible.map((item) => (
                  <ProjectListItem
                    key={item.id}
                    title={item.title}
                    href={item.href}
                    description={item.description}
                    status={item.status && messages.status[item.status]}
                  />
                ))}
              </S.List>
            </AnimatePresence>
            {totalPages > 1 && (
              <Pagination
                current={page}
                total={totalPages}
                getHref={(next) => hrefOf({ status: query.status, page: next })}
                labels={pagination}
              />
            )}
          </S.Block>
        </AnimatePresence>
      )}
    </S.Root>
  )
}

function ProjectResultsFromUrl(props: Props) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const query = parseListQuery(searchParams.get('status'), searchParams.get('page'))
  const canonical = toSearch(query)
  const current = searchParams.size ? `?${searchParams.toString()}` : ''

  useEffect(() => {
    if (canonical !== current) router.replace(`${pathname}${canonical}`, { scroll: false })
  }, [canonical, current, pathname, router])

  return <ProjectResultsView {...props} query={query} pathname={pathname} />
}

export function ProjectResults(props: Props) {
  const pathname = usePathname()

  return (
    <Suspense
      fallback={<ProjectResultsView {...props} query={DEFAULT_QUERY} pathname={pathname} />}
    >
      <ProjectResultsFromUrl {...props} />
    </Suspense>
  )
}
