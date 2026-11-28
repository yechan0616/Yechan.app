import { STATUS_FILTERS, type StatusFilter } from '../../lib/list-query'

import * as S from './project-status-filters.styled'

type Props = {
  selected: StatusFilter
  label: string
  getLabel: (status: StatusFilter) => string
  getHref: (status: StatusFilter) => string
}

export function ProjectStatusFilters({ selected, label, getLabel, getHref }: Props) {
  return (
    <S.Root aria-label={label}>
      {STATUS_FILTERS.map((status) => (
        <S.Filter
          key={status}
          href={getHref(status)}
          scroll={false}
          aria-current={status === selected ? 'true' : undefined}
          $isSelected={status === selected}
        >
          {getLabel(status)}
          {status === selected && <S.Indicator layoutId='project-status-filter' />}
        </S.Filter>
      ))}
    </S.Root>
  )
}
