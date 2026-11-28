'use client'

import { useLayoutEffect, useRef } from 'react'

import { STATUS_FILTERS, type StatusFilter } from '../../lib/list-query'

import * as S from './project-status-filters.styled'

type Props = {
  selected: StatusFilter
  label: string
  getLabel: (status: StatusFilter) => string
  getHref: (status: StatusFilter) => string
}

export function ProjectStatusFilters({ selected, label, getLabel, getHref }: Props) {
  const navRef = useRef<HTMLElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const nav = navRef.current
    const indicator = indicatorRef.current
    if (!nav || !indicator) return

    const place = () => {
      const active = nav.querySelector<HTMLElement>('[aria-current="true"]')
      if (!active) return
      indicator.style.width = `${active.offsetWidth}px`
      indicator.style.transform = `translateX(${active.offsetLeft}px)`
      indicator.dataset.ready = 'true'
    }

    place()
    const observer = new ResizeObserver(place)
    observer.observe(nav)
    return () => observer.disconnect()
  }, [selected])

  return (
    <S.Root ref={navRef} aria-label={label}>
      {STATUS_FILTERS.map((status) => (
        <S.Filter
          key={status}
          href={getHref(status)}
          scroll={false}
          aria-current={status === selected ? 'true' : undefined}
          $isSelected={status === selected}
        >
          {getLabel(status)}
        </S.Filter>
      ))}
      <S.Indicator ref={indicatorRef} aria-hidden='true' />
    </S.Root>
  )
}
