import * as S from './status-message.styled'

type Props = {
  title: string
  description?: string
  action?: React.ReactNode
  role?: 'status' | 'alert'
}

export function StatusMessage({ title, description, action, role = 'status' }: Props) {
  return (
    <S.Root role={role}>
      <S.Title>{title}</S.Title>
      {description && <S.Description>{description}</S.Description>}
      {action}
    </S.Root>
  )
}
