'use client'

import { motion } from 'framer-motion'

import { theme } from '@yechan/theme'

type Props = {
  children: React.ReactNode
  index?: number
  inView?: boolean
}

const { animation } = theme
const hidden = { opacity: 0, y: animation.distance, filter: `blur(${animation.blur}px)` }
const shown = { opacity: 1, y: 0, filter: 'blur(0px)' }

export function FadeIn({ children, index = 0, inView = false }: Props) {
  const transition = {
    duration: animation.duration.base,
    ease: animation.ease,
    delay: inView ? 0 : index * animation.stagger,
  }

  if (inView)
    return (
      <motion.div
        initial={hidden}
        whileInView={shown}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={transition}
      >
        {children}
      </motion.div>
    )

  return (
    <motion.div initial={hidden} animate={shown} transition={transition}>
      {children}
    </motion.div>
  )
}
