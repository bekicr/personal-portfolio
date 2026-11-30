import { motion } from 'framer-motion'
import { useParallax } from '../lib/pointer'
import { EASE_SMOOTH, useReduced } from '../lib/motion'

/**
 * A single floating tool icon.
 * Layer 1 – cursor parallax, Layer 2 – pop-in intro, Layer 3 – endless float, Layer 4 – hover tilt.
 * Transforms and opacity only, so everything stays on the compositor.
 */
function FloatingIcon({ tool, index, baseDelay = 1.15 }) {
  const reduced = useReduced()
  const { x, y } = useParallax(reduced ? 0 : tool.depth, 18)
  const floatDelay = Math.abs(tool.float.delay) % tool.float.duration

  return (
    <motion.div style={{ x, y }} className="relative">
      <motion.div
        initial={{ opacity: reduced ? 1 : 0, scale: reduced ? 1 : 0.4, y: reduced ? 0 : 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={
          reduced
            ? { duration: 0 }
            : {
                delay: baseDelay + index * 0.075,
                type: 'spring',
                stiffness: 260,
                damping: 18,
                mass: 0.7,
              }
        }
      >
        <motion.div
          animate={reduced ? undefined : { y: [0, -10, 0], rotate: [tool.rotate, tool.rotate * -0.6, tool.rotate] }}
          transition={
            reduced
              ? undefined
              : { duration: tool.float.duration, delay: floatDelay, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <motion.div
            whileHover={reduced ? undefined : { scale: 1.14, rotate: 8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 16 }}
            className="group relative block"
            style={{ marginTop: `${tool.dy}px` }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[160%] w-[160%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(136,249,192,0.65)_0%,rgba(136,249,192,0)_68%)] opacity-0 blur-md transition-opacity duration-500 ease-smooth group-hover:opacity-100"
            />
            <img
              src={tool.icon}
              alt={tool.name}
              width={tool.size}
              height={tool.size}
              decoding="async"
              className="tool-icon relative block h-auto select-none"
              style={{ '--icon-size': `${tool.size}px` }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

/** A labelled row of floating icons (WEB STACK / DESIGN & VIDEO). */
export default function FloatingIcons({ label, tools, align = 'left', baseDelay = 1.15, className = '' }) {
  const reduced = useReduced()

  return (
    <div className={className}>
      <motion.p
        initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.6, ease: EASE_SMOOTH, delay: reduced ? 0 : baseDelay - 0.1 }}
        className="kicker mb-3.5"
      >
        {label}
      </motion.p>
      <ul
        role="list"
        className={`flex flex-wrap items-start gap-x-4 gap-y-3 sm:gap-x-5 ${
          align === 'right' ? 'lg:justify-end' : ''
        }`}
      >
        {tools.map((tool, index) => (
          <li key={tool.name} className="leading-none">
            <FloatingIcon tool={tool} index={index} baseDelay={baseDelay} />
          </li>
        ))}
      </ul>
    </div>
  )
}
