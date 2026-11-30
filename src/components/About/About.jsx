import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { usePortfolio } from '../../context/PortfolioContext'
import './About.css'

const EASE_OUT = [0.22, 1, 0.36, 1]

export default function About() {
  const { about } = usePortfolio()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.25, once: true })
  const reduce = useReducedMotion()
  const show = reduce || inView

  const fade = (delay = 0, y = 28) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: show ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration: 0.8, delay, ease: EASE_OUT },
  })

  return (
    <section className="about" id="about" ref={ref}>
      <div className="ab-glow" />
      <div className="ab-inner">
        <motion.div
          className="ab-photo"
          initial={reduce ? false : { opacity: 0, x: -40 }}
          animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
        >
          <div className="ab-shape" />
          <div className="ab-shape ab-shape-2" />
          <img src={about.photo} alt={about.photoAlt} width="800" height="1066" />
        </motion.div>

        <div className="ab-text">
          <motion.span className="ab-kicker" {...fade(0.1)}>{about.kicker}</motion.span>
          <motion.h2 className="ab-h2" {...fade(0.2)}>
            {about.titleLines.map((l) => (
              <span key={l.text} className={l.style === 'accent' ? 'ab-accent' : 'ab-bold'}>{l.text} </span>
            ))}
          </motion.h2>
          <motion.p className="ab-intro" {...fade(0.3)}>{about.intro}</motion.p>
          {about.bio.map((p, i) => (
            <motion.p className="ab-bio" key={i} {...fade(0.4 + i * 0.1)}>{p}</motion.p>
          ))}

          <motion.ul className="ab-chips" {...fade(0.6)}>
            {about.chips.map((c) => (
              <li key={c.word}><strong>{c.word}</strong><span>{c.text}</span></li>
            ))}
          </motion.ul>

          <motion.dl className="ab-facts" {...fade(0.7)}>
            {about.facts.map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </motion.dl>

          <motion.div className="ab-btns" {...fade(0.8)}>
            <a className="ab-btn ab-btn-mint" href={about.primaryButton.href}>{about.primaryButton.label}</a>
            <a className="ab-btn ab-btn-line" href={about.cvButton.href} download={about.cvButton.filename}>
              {about.cvButton.label}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m0 0l-5-5m5 5l5-5M4 21h16" /></svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
