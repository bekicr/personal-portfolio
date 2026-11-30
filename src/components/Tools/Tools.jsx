import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { usePortfolio } from '../../context/PortfolioContext'
import './Tools.css'

const EASE_OUT = [0.22, 1, 0.36, 1]
const START_ANGLE = { inner: -90, outer: -60 }

function Ring({ ring, tools }) {
  const list = tools.filter((t) => t.ring === ring)
  return (
    <div className={`tl-ring tl-ring-${ring}`}>
      {list.map((t, i) => {
        const a = START_ANGLE[ring] + (i * 360) / list.length
        return (
          <div className="tl-slot" key={t.id} style={{ '--a': `${a}deg`, '--na': `${-a}deg` }}>
            <div className="tl-upright">
              <button type="button" className="tl-item" aria-label={`${t.name}: ${t.use}`}>
                <img src={t.icon} alt="" draggable="false" />
                <span className="tl-tip"><b>{t.name}</b>{t.use}</span>
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default function Tools() {
  const { tools, toolsIntro } = usePortfolio()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3, once: true })
  const reduce = useReducedMotion()
  const show = reduce || inView

  return (
    <section className={`tools${reduce ? ' tl-static' : ''}`} id="tools" ref={ref}>
      <div className="tl-glow" />
      <div className="tl-grid-bg" />
      <div className="tl-inner">
        <motion.div
          className="tl-copy"
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
        >
          <span className="tl-kicker">{toolsIntro.kicker}</span>
          <h2 className="tl-h2">
            <span className="tl-light">{toolsIntro.light}</span>
            <span className="tl-bold">{toolsIntro.bold}</span>
          </h2>
          <p>{toolsIntro.text}</p>
        </motion.div>

        <motion.div
          className="tl-orbit"
          initial={reduce ? false : { opacity: 0, scale: 0.8 }}
          animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 1, delay: 0.15, ease: EASE_OUT }}
        >
          <div className="tl-dash tl-dash-inner" />
          <div className="tl-dash tl-dash-outer" />
          <div className="tl-core"><span>{toolsIntro.core[0]}<br />{toolsIntro.core[1]}</span></div>
          <Ring ring="inner" tools={tools} />
          <Ring ring="outer" tools={tools} />
        </motion.div>
      </div>
    </section>
  )
}
