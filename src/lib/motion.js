import { useReducedMotion } from 'framer-motion'

/** Shared easing + duration tokens so every animation feels like one system. */
export const EASE_SMOOTH = [0.22, 1, 0.36, 1]
export const DUR = {
  fast: 0.6,
  base: 0.8,
  slow: 1,
}

/** Real preference check, always a boolean. */
export function useReduced() {
  return useReducedMotion() ?? false
}

/** Parent/child pair used to reveal a headline letter by letter out of a mask. */
export const lettersParent = (delay = 0, stagger = 0.045) => ({
  hidden: {},
  show: {
    transition: { delayChildren: delay, staggerChildren: stagger },
  },
})

export const letterChild = (reduced) => ({
  hidden: { y: reduced ? 0 : '118%', opacity: reduced ? 1 : 0 },
  show: {
    y: '0%',
    opacity: 1,
    transition: { duration: reduced ? 0 : 0.9, ease: EASE_SMOOTH },
  },
})

/** Fade + slide used for italic words, copy blocks and section reveals. */
export const fadeUp = (delay = 0, reduced = false, distance = 26) => ({
  hidden: { opacity: 0, y: reduced ? 0 : distance },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: reduced ? 0 : 0.8, ease: EASE_SMOOTH, delay: reduced ? 0 : delay },
  },
})

/** Used with whileInView on every section. */
export const revealOnScroll = (reduced, delay = 0) => ({
  hidden: { opacity: 0, y: reduced ? 0 : 48 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: reduced ? 0 : 0.9, ease: EASE_SMOOTH, delay: reduced ? 0 : delay },
  },
})

export const staggerParent = (reduced, stagger = 0.1, delay = 0) => ({
  hidden: {},
  show: {
    transition: {
      delayChildren: reduced ? 0 : delay,
      staggerChildren: reduced ? 0 : stagger,
    },
  },
})

export const VIEWPORT = { once: true, amount: 0.2 }
