import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { usePortfolio } from '../../context/PortfolioContext'
import './Services.css'

/*
  Animation (inspired by the reference video):
  1. hidden  -> nothing visible
  2. rise    -> a stack of cards slides up to the centre
  3. lift/drop (x2) -> the top card lifts and goes to the back (the "shuffle")
  4. fan     -> the stack spreads into an overlapping, tilted row (1.5s, ease 0.75,0,0.24,1)
              heading, stickers, description and button reveal at the same time
  5. done    -> hover effects are enabled
*/

const EASE_FAN = [0.75, 0, 0.24, 1]
const EASE_OUT = [0.22, 1, 0.36, 1]

// pose of each card inside the stack, by slot (0 = front)
const STACK = [
  { x: 0, y: 0, rotate: -3, scale: 1 },
  { x: 8, y: 6, rotate: 4, scale: 0.98 },
  { x: -8, y: 10, rotate: -7, scale: 0.96 },
  { x: 12, y: 14, rotate: 8, scale: 0.94 },
]
// tilt and vertical offset of each card in the fanned row
const FAN_ROT = [-7, 3, -4, 6]
const FAN_Y = [18, -12, 10, -6]

function useCardSize() {
  const [size, setSize] = useState({ w: 300, h: 400, step: 252, mobile: false })
  useEffect(() => {
    const calc = () => {
      const vw = window.innerWidth
      if (vw < 760) return setSize({ w: 0, h: 0, step: 0, mobile: true })
      const w = vw >= 1200 ? 300 : vw >= 980 ? 250 : 210
      setSize({ w, h: Math.round(w * 1.3333), step: Math.round(w * 0.84), mobile: false })
    }
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [])
  return size
}

function CardContent({ s }) {
  return (
    <>
      <span className="svc-num">{s.number}</span>
      <h3 className="svc-title">
        {s.titleLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </h3>
      <p className="svc-tagline">{s.tagline}</p>
      <div className="svc-bottom">
        {s.icons.length > 0
          ? s.icons.map((name) => (
              <img key={name} className="svc-icon" src={`/assets/icons/${name}.png`} alt="" loading="lazy" />
            ))
          : s.tags.map((tag) => (
              <span key={tag} className="svc-chip">
                {tag}
              </span>
            ))}
      </div>
    </>
  )
}

export default function Services() {
  const { services, servicesIntro } = usePortfolio()
  const trigRef = useRef(null)
  const inView = useInView(trigRef, { amount: 0.6, once: true })
  const reduce = useReducedMotion()
  const size = useCardSize()
  const n = services.length

  const [phase, setPhase] = useState('hidden')
  const [order, setOrder] = useState(() => services.map((_, i) => i)) // front -> back
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    if (!inView) return
    if (reduce || size.mobile) {
      setPhase('done')
      return
    }
    const timers = []
    const at = (ms, fn) => timers.push(setTimeout(fn, ms))
    const cycle = () => setOrder((o) => [...o.slice(1), o[0]])

    setOrder(services.map((_, i) => i))
    setPhase('rise')
    at(1150, () => setPhase('lift'))
    at(1500, () => {
      cycle()
      setPhase('drop')
    })
    at(2000, () => setPhase('lift'))
    at(2350, () => {
      cycle()
      setPhase('drop')
    })
    at(2950, () => setPhase('fan'))
    at(4900, () => setPhase('done'))
    return () => timers.forEach(clearTimeout)
  }, [inView, reduce, size.mobile])

  const fanning = phase === 'fan' || phase === 'done'
  const show = fanning || (size.mobile && phase === 'done')

  const fanPose = (i) => ({
    opacity: 1,
    x: (i - (n - 1) / 2) * size.step,
    y: FAN_Y[i % FAN_Y.length],
    rotate: FAN_ROT[i % FAN_ROT.length],
    scale: 1,
  })

  const pose = (i) => {
    const slot = order.indexOf(i)
    const s = STACK[slot % STACK.length]
    switch (phase) {
      case 'hidden':
        return { opacity: 0, x: s.x, y: size.h + 160, rotate: s.rotate, scale: s.scale }
      case 'rise':
      case 'drop':
        return { opacity: 1, ...s }
      case 'lift':
        return slot === 0
          ? { opacity: 1, x: s.x + 80, y: -130, rotate: 11, scale: 1.04 }
          : { opacity: 1, ...s }
      default:
        return fanPose(i)
    }
  }

  const transition = (i) => {
    const slot = order.indexOf(i)
    switch (phase) {
      case 'hidden':
        return { duration: 0 }
      case 'rise':
        return { duration: 0.95, ease: EASE_OUT, delay: (n - 1 - slot) * 0.07 }
      case 'lift':
        return { duration: 0.35, ease: [0.3, 0, 0.2, 1] }
      case 'drop':
        return { duration: 0.55, ease: EASE_OUT }
      case 'fan':
        return { duration: 1.5, ease: EASE_FAN, delay: i * 0.04 }
      default:
        return { type: 'spring', stiffness: 260, damping: 22 }
    }
  }

  const zIndex = (i) => (fanning ? (hovered === i ? 50 : i + 1) : n - order.indexOf(i))

  const reveal = (delay = 0, y = 24) => ({
    initial: false,
    animate: { opacity: show ? 1 : 0, y: show ? 0 : y },
    transition: { duration: 0.9, ease: EASE_OUT, delay: show ? delay : 0 },
  })

  const maskLine = (delay) => ({
    initial: false,
    animate: { y: show ? '0%' : '118%' },
    transition: { duration: 0.95, ease: EASE_FAN, delay: show ? delay : 0 },
  })

  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="svc-glow" aria-hidden="true" />
      <div className="svc-grid" aria-hidden="true" />

      <div className="svc-inner">
        <motion.span className="svc-kicker" {...reveal(0.1, 12)}>
          {servicesIntro.kicker}
        </motion.span>

        <h2 id="services-title" className="svc-h2">
          <span className="svc-mask">
            <motion.span className="svc-light" {...maskLine(0.15)}>
              {servicesIntro.lineLight}
            </motion.span>
          </span>
          <span className="svc-mask">
            <motion.span className="svc-bold" {...maskLine(0.3)}>
              {servicesIntro.lineBold}
            </motion.span>
          </span>
        </h2>

        <div ref={trigRef} className="svc-trigger">
        {!size.mobile && (
          <div
            className="svc-stage"
            style={{ height: size.h + 110, '--span': `${(size.step * (n - 1)) / 2 + size.w / 2}px` }}
          >
            <motion.div
              className="svc-sticker svc-sticker-left"
              initial={false}
              animate={{ scale: show ? 1 : 0, rotate: show ? -9 : -30, opacity: show ? 1 : 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 14, delay: show ? 1.0 : 0 }}
            >
              <span className="svc-sticker-in">{servicesIntro.stickerLeft}</span>
            </motion.div>
            <motion.div
              className="svc-sticker svc-sticker-right"
              initial={false}
              animate={{ scale: show ? 1 : 0, rotate: show ? 8 : 30, opacity: show ? 1 : 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 14, delay: show ? 1.2 : 0 }}
            >
              <span className="svc-sticker-in svc-float-b">{servicesIntro.stickerRight}</span>
            </motion.div>

            <div className="svc-cards">
              {services.map((s, i) => {
                const p = pose(i)
                return (
                  <motion.article
                    key={s.id}
                    className="svc-card"
                    style={{
                      width: size.w,
                      height: size.h,
                      marginLeft: -size.w / 2,
                      marginTop: -size.h / 2,
                      zIndex: zIndex(i),
                      color: s.textColor,
                      backgroundImage: `url(${s.image})`,
                      '--cw': `${size.w}px`,
                    }}
                    initial={false}
                    animate={p}
                    whileHover={
                      phase === 'done'
                        ? { y: FAN_Y[i % FAN_Y.length] - 30, rotate: 0, scale: 1.06 }
                        : undefined
                    }
                    transition={transition(i)}
                    onHoverStart={() => phase === 'done' && setHovered(i)}
                    onHoverEnd={() => setHovered(null)}
                  >
                    <CardContent s={s} />
                  </motion.article>
                )
              })}
            </div>
          </div>
        )}

        {size.mobile && (
          <div className="svc-mgrid">
            {services.map((s, i) => (
              <motion.article
                key={s.id}
                className="svc-card svc-card-m"
                style={{ color: s.textColor, backgroundImage: `url(${s.image})`, '--cw': '170px' }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, ease: EASE_OUT, delay: (i % 2) * 0.1 }}
              >
                <CardContent s={s} />
              </motion.article>
            ))}
          </div>
        )}

        </div>

        <motion.p className="svc-desc" {...reveal(0.9)}>
          {servicesIntro.description}
        </motion.p>

        <motion.a className="svc-cta" href={servicesIntro.ctaHref} {...reveal(1.1)}>
          {servicesIntro.ctaLabel}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 12h16M14 6l6 6-6 6" />
          </svg>
        </motion.a>
      </div>
    </section>
  )
}
