import { css, type Theme } from '@emotion/react'

export const globalStyles = (theme: Theme) => css`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  * {
    margin: 0;
    padding: 0;
  }

  html {
    -webkit-text-size-adjust: 100%;
  }

  body {
    font-family: ${theme.font.family.sans};
    font-size: ${theme.font.size.md};
    line-height: ${theme.font.lineHeight.body};
    color: ${theme.color.text.primary};
    background: ${theme.color.bg.base};
    -webkit-font-smoothing: antialiased;
    text-wrap: pretty;
    overflow-wrap: break-word;
    word-break: keep-all;
  }

  img,
  picture,
  svg,
  video {
    display: block;
    max-width: 100%;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  :focus-visible {
    outline: 2px solid ${theme.color.text.primary};
    outline-offset: 2px;
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
    color: inherit;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }
`
