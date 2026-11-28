import * as S from './metadata-field.styled'

type Props = {
  label: string
  value: React.ReactNode
}

export function MetadataField({ label, value }: Props) {
  return (
    <S.Root>
      <S.Label>{label}</S.Label>
      <S.Value>{value}</S.Value>
    </S.Root>
  )
}
