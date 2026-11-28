'use client'

import { MotionConfig } from 'framer-motion'

import { theme } from '@yechan/theme'

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion='user' transition={theme.animation.spring}>
      {children}
    </MotionConfig>
  )
}
