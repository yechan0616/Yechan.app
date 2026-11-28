const palette = {
  white: '#ffffff',
  gray50: '#f7f7f8',
  gray100: '#eeeef0',
  gray200: '#e4e4e7',
  gray300: '#c9c9ce',
  gray400: '#a0a0a8',
  gray500: '#71717a',
  gray600: '#727272',
  gray700: '#484848',
  gray900: '#111111',
  blue500: '#3b6cf6',
} as const

export const color = {
  bg: {
    base: palette.white,
    surface: palette.gray50,
    muted: palette.gray100,
  },
  text: {
    primary: palette.gray900,
    secondary: palette.gray700,
    tertiary: palette.gray500,
    muted: palette.gray600,
    disabled: palette.gray400,
    inverse: palette.white,
  },
  border: {
    subtle: palette.gray100,
    default: palette.gray200,
    strong: palette.gray300,
  },
  accent: {
    default: palette.blue500,
  },
} as const
