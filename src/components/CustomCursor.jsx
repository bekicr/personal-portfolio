import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'
import { useReduced } from '../lib/motion'

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, [data-cursor="hover"]'

/**
 * Mint dot + soft ring cursor. Desktop (fine pointer) only, and switched off entirely
 * for users who prefer reduced motion — the native cursor takes over in that case.
 */
export default function CustomCursor() {
  const reduced = useReduced()
  const [active, setActive] = useState(false)
  const [hovering, setHovering] = useState(false)

  const dotX = useSpring(0, { stiffness: 1200, damping: 60, mass: 0.25 })
  const dotY = useSpring(0, { stiffness: 1200, damping: 60, mass: 0.25 })
  const ringX = useSpring(0, { stiffness: 260, damping: 26, mass: 0.5 })
  const ringY = useSpring(0, { stiffness: 260, damping: 26, mass: 0.5 })

  useEffect(() => {
    if (reduced) return
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!finePointer) return

    setActive(true)
    document.body.classList.add('has-custom-cursor')

    const onMove = (event) => {
      dotX.set(event.clientX)
      dotY.set(event.clientY)
      ringX.set(event.clientX)
      ringY.set(event.clientY)
    }

    const onOver = (event) => {
      const target = event.target
      setHovering(target instanceof Element ? Boolean(target.closest(INTERACTIVE)) : false)
    }

    const onLeave = () => setActive(false)
    const onEnter = () => setActive(true)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [dotX, dotY, ringX, ringY, reduced])

  if (!active) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden lg:block">
      <motion.div style={{ x: dotX, y: dotY }} className="absolute left-0 top-0">
        <span className="block h-2 w-2 rounded-full bg-mint shadow-[0_0_12px_rgba(136,249,192,0.9)]" style={{ margin: '-4px 0 0 -4px' }} />
      </motion.div>
      <motion.div style={{ x: ringX, y: ringY }} className="absolute left-0 top-0">
        <motion.span
          animate={{ scale: hovering ? 2.1 : 1, opacity: hovering ? 0.9 : 0.45 }}
          transition={{ type: 'spring', stiffness: 240, damping: 22 }}
          className="block h-9 w-9 rounded-full border border-mint"
          style={{ margin: '-18px 0 0 -18px' }}
        />
      </motion.div>
    </div>
  )
}
