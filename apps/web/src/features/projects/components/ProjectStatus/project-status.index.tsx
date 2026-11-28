import * as S from './project-status.styled'

type Props = {
  label: string
}

export function ProjectStatus({ label }: Props) {
  return <S.Root>{label}</S.Root>
}
