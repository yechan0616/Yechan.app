const palette = {
  white: '#ffffff',
  gray50: '#f7f7f8',
  gray100: '#eeeef0',
  gray300: '#c9c9ce',
  gray500: '#8a8a93',
  gray700: '#4a4a52',
  gray900: '#16161a',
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
    inverse: palette.white,
  },
  border: {
    default: palette.gray100,
    strong: palette.gray300,
  },
  accent: {
    default: palette.blue500,
  },
} as const
