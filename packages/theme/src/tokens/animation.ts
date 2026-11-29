export const animation = {
  duration: {
    fast: 0.5,
    base: 1.1,
  },
  ease: [0.19, 1, 0.22, 1],
  distance: 24,
  blur: 8,
  stagger: 0.12,
  lift: 4,
  press: 0.92,
  spring: {
    type: 'spring',
    stiffness: 120,
    damping: 24,
    mass: 1.6,
  },
} as const
