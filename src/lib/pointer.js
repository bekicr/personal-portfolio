import { useEffect } from 'react'
import { motionValue, useSpring, useTransform } from 'framer-motion'

/**
 * One shared pointer source for the whole page.
 * Values are normalised to -0.5 → 0.5 so they can be re-used as a parallax driver.
 */
export const pointerX = motionValue(0)
export const pointerY = motionValue(0)

export function usePointerTracking(enabled = true) {
  useEffect(() => {
    if (!enabled) return
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!finePointer) return

    let frame = 0
    const onMove = (event) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        pointerX.set(event.clientX / window.innerWidth - 0.5)
        pointerY.set(event.clientY / window.innerHeight - 0.5)
      })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [enabled])
}

/**
 * Soft parallax offset for a single element.
 * `depth` (0–1) controls how strongly it follows the cursor, `amount` is the max travel in px.
 * Pass a negative depth to move against the pointer.
 */
export function useParallax(depth = 0.5, amount = 22) {
  const x = useTransform(pointerX, [-0.5, 0.5], [amount * depth, -amount * depth])
  const y = useTransform(pointerY, [-0.5, 0.5], [amount * depth * 0.7, -amount * depth * 0.7])
  const springX = useSpring(x, { stiffness: 60, damping: 18, mass: 0.6 })
  const springY = useSpring(y, { stiffness: 60, damping: 18, mass: 0.6 })

  return { x: springX, y: springY }
}
