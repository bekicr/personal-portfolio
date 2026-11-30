import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { EASE_SMOOTH, lettersParent, letterChild, useReduced } from '../lib/motion'
import { useParallax } from '../lib/pointer'
import { scrollToTarget } from '../lib/smoothScroll'
import { usePortfolio } from '../context/PortfolioContext'
import { webStackTools, designVideoTools } from '../data/tools'
import FloatingIcons from './FloatingIcons'
import MagneticButton from './MagneticButton'

/** Giant condensed headline: every letter slides up out of its own mask. */
function HeadlineWord({ text, className = '', delay = 0, stagger = 0.05 }) {
  const reduced = useReduced()
  return (
    <motion.span
      variants={lettersParent(delay, stagger)}
      initial="hidden"
      animate="show"
      aria-label={text}
      className={`block font-display uppercase leading-[0.9] tracking-[-0.015em] ${className}`}
    >
      {text.split('').map((char, index) => (
        <span key={`${char}-${index}`} aria-hidden="true" className="inline-block overflow-hidden leading-[0.9]">
          <motion.span variants={letterChild(reduced)} className="inline-block leading-[0.9] will-change-transform">
            {char}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

/** Italic serif accent word that fades in after the headline. */
function ItalicWord({ text, className = '', delay = 0 }) {
  const reduced = useReduced()
  return (
    <motion.span
      initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.8, ease: EASE_SMOOTH, delay: reduced ? 0 : delay }}
      className={`block font-serif font-semibold italic leading-[0.9] tracking-[-0.01em] ${className}`}
    >
      {text}
    </motion.span>
  )
}

export default function Hero() {
  const { hero } = usePortfolio()
  const reduced = useReduced()
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })

  // The big words drift apart as the hero scrolls away.
  const leftDrift = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -150])
  const rightDrift = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 150])

  // Portrait + glow move slightly against the cursor.
  const { x: portraitX, y: portraitY } = useParallax(reduced ? 0 : -0.55, 26)

  const fade = (delay, distance = 20) => ({
    initial: { opacity: reduced ? 1 : 0, y: reduced ? 0 : distance },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0 : 0.8, ease: EASE_SMOOTH, delay: reduced ? 0 : delay },
  })

  return (
    <section
      id="home"
      ref={heroRef}
      aria-label="Introduction"
      className="relative isolate flex min-h-screen w-full flex-col overflow-hidden pb-6 pt-[calc(72px+16px)] lg:pb-8 lg:pt-[calc(92px+16px)]"
    >
      {/* background: indigo glow + faint grid texture (decorative only) */}
      <div aria-hidden="true" className="glow-hero pointer-events-none absolute inset-0 opacity-80 lg:opacity-100" />
      <div aria-hidden="true" className="grid-texture pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1800px] flex-1 flex-col px-5 sm:px-8 lg:px-16">
        {/* ---------- 3-column grid: left copy | portrait | right copy ---------- */}
        <div className="grid flex-1 grid-cols-1 gap-10 lg:grid-cols-[1fr_minmax(300px,38vw)_1fr] lg:gap-8">
          {/* ================= LEFT COLUMN ================= */}
          <div className="order-2 flex flex-col items-center gap-6 text-center lg:order-1 lg:items-start lg:gap-7 lg:text-left">
            {/* BUILD + websites */}
            <motion.div style={{ x: leftDrift }} className="w-full">
              <HeadlineWord
                text={hero.headlineLeft.big}
                className="whitespace-nowrap text-[clamp(80px,min(11vw,22vh),210px)] text-white"
                delay={0.08}
              />
              <ItalicWord
                text={hero.headlineLeft.italic}
                delay={0.85}
                className="whitespace-nowrap text-[clamp(48px,min(5.5vw,11vh),110px)] text-white lg:ml-1.5"
              />
            </motion.div>

            {/* WEB STACK + icons */}
            <FloatingIcons
              label="WEB STACK"
              tools={webStackTools}
              baseDelay={1.15}
              className="hero-icon-row flex flex-col items-center text-center lg:items-start lg:text-left"
            />

            {/* tagline + paragraph + CTA */}
            <motion.div {...fade(1.25)} className="flex w-full max-w-[330px] flex-col items-center lg:items-start">
              <p className="kicker mb-3.5">{hero.kicker}</p>
              <p className="text-balance text-[14.5px] leading-relaxed text-white/80">{hero.paragraph}</p>
              <MagneticButton
                as="a"
                href={hero.cta.href}
                arrow
                className="mt-6"
                onClick={(event) => {
                  event.preventDefault()
                  scrollToTarget(hero.cta.href)
                }}
              >
                {hero.cta.label}
              </MagneticButton>
            </motion.div>
          </div>

          {/* ================= CENTER COLUMN: portrait ================= */}
          <div className="order-1 flex items-end justify-center lg:order-2">
            <motion.div
              style={{ x: portraitX, y: portraitY }}
              initial={{ opacity: reduced ? 1 : 0, scale: reduced ? 1 : 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduced ? 0 : 1.1, ease: EASE_SMOOTH, delay: reduced ? 0 : 0.45 }}
              className="relative"
            >
              {/* glowing indigo radial gradient behind the portrait */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: reduced ? 1 : 0, scale: reduced ? 1 : 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reduced ? 0 : 1.2, ease: EASE_SMOOTH, delay: reduced ? 0 : 0.5 }}
                className="pointer-events-none absolute left-1/2 top-[46%] h-[125%] w-[230%] -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  animate={reduced ? undefined : { opacity: [0.72, 1, 0.72], scale: [1, 1.06, 1] }}
                  transition={reduced ? undefined : { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full w-full rounded-full bg-[radial-gradient(ellipse_at_center,rgba(99,49,251,0.95)_0%,rgba(99,49,251,0.5)_38%,rgba(99,49,251,0)_72%)] blur-2xl"
                />
              </motion.div>

              <picture className="relative flex justify-center">
                <source
                  type="image/webp"
                  srcSet="/assets/cutout-560.webp 560w, /assets/cutout.webp 1086w"
                  sizes="(min-width: 1024px) 700px, (min-width: 640px) 420px, 78vw"
                />
                <img
                  src="/assets/cutout.png"
                  alt="Portrait of Bereket Hailu, website developer and digital marketer"
                  width="1086"
                  height="1448"
                  fetchpriority="high"
                  decoding="async"
                  className="portrait-mask block h-[min(50vh,440px)] w-auto max-w-[calc(100vw-2.5rem)] object-contain lg:h-[min(80vh,780px)] lg:max-w-[calc(min(38vw,700px)-40px)]"
                  style={{
                    filter:
                      'contrast(1.06) saturate(1.06) drop-shadow(-3px 0 8px rgba(136,249,192,0.45)) drop-shadow(4px 0 22px rgba(99,49,251,0.85))',
                  }}
                />
              </picture>
            </motion.div>
          </div>

          {/* ================= RIGHT COLUMN ================= */}
          <div className="order-3 flex flex-col items-center gap-6 text-center lg:items-end lg:gap-7 lg:text-right">
            {/* GROW + brands */}
            <motion.div style={{ x: rightDrift }} className="w-full">
              <HeadlineWord
                text={hero.headlineRight.big}
                className="whitespace-nowrap text-[clamp(80px,min(11vw,22vh),210px)] text-mint"
                delay={0.26}
              />
              <ItalicWord
                text={hero.headlineRight.italic}
                delay={1}
                className="whitespace-nowrap text-[clamp(48px,min(5.5vw,11vh),110px)] text-white lg:mr-1.5"
              />
            </motion.div>

            {/* DESIGN & VIDEO + icons */}
            <FloatingIcons
              label="DESIGN & VIDEO"
              tools={designVideoTools}
              align="right"
              baseDelay={1.45}
              className="hero-icon-row flex flex-col items-center text-center lg:items-end lg:text-right"
            />

            {/* services list */}
            <motion.ul
              {...fade(1.4)}
              className="flex w-full max-w-[280px] flex-col gap-3.5 text-center lg:max-w-none lg:items-end lg:text-right"
            >
              {hero.serviceList.map((service) => (
                <li
                  key={service}
                  className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/85 transition-colors duration-500 hover:text-mint"
                >
                  {service}
                </li>
              ))}
            </motion.ul>
          </div>
        </div>

        {/* ---------- bottom strip (normal flow, at the very bottom) ---------- */}
        <motion.div
          {...fade(1.5)}
          className="mx-auto mt-8 flex w-full max-w-[1312px] flex-col items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white/50 lg:mt-10 lg:flex-row lg:justify-between"
        >
          <span>{hero.strip[0]}</span>
          <span className="flex items-center gap-2.5 text-white/85">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-mint shadow-[0_0_12px_#88F9C0]" />
            {hero.strip[1]}
          </span>
          <span>{hero.strip[2]}</span>
        </motion.div>
      </div>
    </section>
  )
}
