import { motion } from 'framer-motion'
import { useMagnetic } from '../hooks/useMagnetic'
import { useReduced } from '../lib/motion'

const VARIANTS = {
  solid:
    'bg-mint text-onyx shadow-[0_0_0_rgba(136,249,192,0)] hover:shadow-[0_14px_40px_-10px_rgba(136,249,192,0.55)]',
  outline: 'border-[1.5px] border-white/85 text-white hover:border-mint hover:text-mint',
  ghost: 'text-white/80 hover:text-mint',
}

/**
 * Pill button with a magnetic hover pull and an arrow that slides on hover.
 * Renders an <a> when `href` is passed, otherwise a <button>.
 */
export default function MagneticButton({
  as,
  href,
  children,
  variant = 'solid',
  arrow = false,
  className = '',
  onClick,
  ...rest
}) {
  const reduced = useReduced()
  const { ref, x, y, handlers } = useMagnetic({ disabled: reduced })
  const Component = motion[as || (href ? 'a' : 'button')]

  return (
    <Component
      ref={ref}
      href={href}
      onClick={onClick}
      style={{ x, y }}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      className={`group relative inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-[12px] font-extrabold uppercase tracking-[0.16em] transition-colors duration-500 ${VARIANTS[variant]} ${className}`}
      {...handlers}
      {...rest}
    >
      <span className="relative block">{children}</span>
      {arrow && (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-[18px] w-[18px] transition-transform duration-500 ease-smooth group-hover:translate-x-1.5"
        >
          <path d="M4 12h16M14 6l6 6-6 6" />
        </svg>
      )}
    </Component>
  )
}
