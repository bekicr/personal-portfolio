import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { EASE_SMOOTH, useReduced } from '../lib/motion'
import { getLenis, scrollToTarget } from '../lib/smoothScroll'
import { usePortfolio } from '../context/PortfolioContext'
import MagneticButton from './MagneticButton'

export default function Navbar() {
  const { navLinks, profile } = usePortfolio()
  const reduced = useReduced()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  // Set when a link is tapped inside the mobile menu, so the scroll can wait
  // until the menu has closed and Lenis is running again.
  const pendingHref = useRef(null)

  useMotionValueEvent(scrollY, 'change', (value) => {
    setScrolled(value > 24)
  })

  // Lock scrolling behind the mobile menu and close it on Escape.
  useEffect(() => {
    if (!open) return
    const lenis = getLenis()
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      lenis?.start()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const go = (event, href) => {
    event.preventDefault()
    const wasOpen = open
    setOpen(false)
    // Links that are not wired to a section yet ("#") simply do nothing.
    if (!href || href === '#') return
    // While the menu is open Lenis is stopped, so scroll once it is closed.
    if (wasOpen) pendingHref.current = href
    else scrollToTarget(href)
  }

  // Runs after the menu-close effect above, i.e. once Lenis is running again.
  useEffect(() => {
    if (open || !pendingHref.current) return
    const href = pendingHref.current
    pendingHref.current = null
    scrollToTarget(href)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-smooth ${
        scrolled ? 'bg-onyx/75 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Main"
        className={`mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between px-5 transition-all duration-500 ease-smooth sm:px-8 lg:h-[92px] lg:px-16 ${
          scrolled ? 'border-b border-white/10' : 'border-b border-transparent'
        }`}
      >
        <a
          href="#top"
          onClick={(event) => go(event, '#top')}
          className="font-sans text-[21px] font-extrabold tracking-[-0.02em] text-white lg:text-[25px]"
          aria-label={`${profile.name} — back to top`}
        >
          {profile.firstName}
          <span className="text-mint">.</span>
        </a>

        <ul className="hidden items-center gap-11 lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={(event) => go(event, link.href)}
                className="group relative text-[12px] font-semibold uppercase tracking-[0.18em] text-white/75 transition-colors duration-500 hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-mint transition-transform duration-500 ease-smooth group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <MagneticButton
            as="a"
            href="#contact"
            variant="outline"
            onClick={(event) => go(event, '#contact')}
            className="hidden !px-6 !py-3 lg:inline-flex"
          >
            HIRE ME
          </MagneticButton>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 lg:hidden"
          >
            <span className="relative block h-3.5 w-5">
              <motion.span
                animate={{ y: open ? 6 : 0, rotate: open ? 45 : 0 }}
                transition={{ duration: reduced ? 0 : 0.4, ease: EASE_SMOOTH }}
                className="absolute left-0 top-0 block h-[1.5px] w-5 bg-white"
              />
              <motion.span
                animate={{ y: open ? -6 : 0, rotate: open ? -45 : 0 }}
                transition={{ duration: reduced ? 0 : 0.4, ease: EASE_SMOOTH }}
                className="absolute bottom-0 left-0 block h-[1.5px] w-5 bg-white"
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.4, ease: EASE_SMOOTH }}
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 bg-onyx/95 px-5 pb-10 pt-10 backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, y: reduced ? 0 : 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduced ? 0 : 0.6, ease: EASE_SMOOTH, delay: index * 0.06 }}
                  className="border-b border-white/10"
                >
                  <a
                    href={link.href}
                    onClick={(event) => go(event, link.href)}
                    className="block py-4 font-display text-[42px] uppercase leading-none text-white transition-colors duration-300 hover:text-mint"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: reduced ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : 0.6, ease: EASE_SMOOTH, delay: 0.28 }}
              className="mt-8 flex flex-col gap-4"
            >
              <MagneticButton
                as="a"
                href="#contact"
                arrow
                onClick={(event) => go(event, '#contact')}
                className="w-full"
              >
                HIRE ME
              </MagneticButton>
              <a
                href={`mailto:${profile.email}`}
                className="text-center text-[13px] font-semibold tracking-[0.12em] text-white/60"
              >
                {profile.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
