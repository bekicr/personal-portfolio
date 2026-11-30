import { useCallback, useRef } from 'react'
import { useSpring } from 'framer-motion'

const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value))

/**
 * Magnetic hover: the element leans toward the cursor and springs back on leave.
 * Returns a ref to attach, spring values for x/y and the pointer handlers.
 */
export function useMagnetic({ strength = 0.32, max = 18, disabled = false } = {}) {
  const ref = useRef(null)
  const springX = useSpring(0, { stiffness: 150, damping: 15, mass: 0.4 })
  const springY = useSpring(0, { stiffness: 150, damping: 15, mass: 0.4 })

  const onPointerMove = useCallback(
    (event) => {
      if (disabled || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const offsetX = event.clientX - (rect.left + rect.width / 2)
      const offsetY = event.clientY - (rect.top + rect.height / 2)
      springX.set(clamp(offsetX * strength, max))
      springY.set(clamp(offsetY * strength, max * 0.6))
    },
    [disabled, max, springX, springY, strength]
  )

  const onPointerLeave = useCallback(() => {
    springX.set(0)
    springY.set(0)
  }, [springX, springY])

  return {
    ref,
    x: springX,
    y: springY,
    handlers: disabled ? {} : { onPointerMove, onPointerLeave },
  }
}
