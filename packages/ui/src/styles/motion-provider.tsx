'use client'

import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion'

import { theme } from '@yechan/theme'

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion='user' transition={theme.animation.spring}>
        {children}
      </MotionConfig>
    </LazyMotion>
  )
}
