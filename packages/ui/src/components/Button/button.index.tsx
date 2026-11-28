import * as S from './button.styled'

type Props = {
  children: React.ReactNode
  variant?: S.ButtonVariant
  type?: 'button' | 'submit'
  disabled?: boolean
}

export function Button({ children, variant = 'solid', type = 'button', disabled }: Props) {
  return (
    <S.Root $variant={variant} type={type} disabled={disabled}>
      {children}
    </S.Root>
  )
}
