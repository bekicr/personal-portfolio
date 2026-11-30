import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { projectCategories, projectsIntro } from '../../data/projects'
import './Projects.css'

/*
  Projects / portfolio section.
  1. idle  -> the four category cards stagger up into a row, then hold
  2. click -> the chosen card moves to the left, its projects fade in on the right
  3. back  -> all four cards come back
  Every project is a "Coming Soon" placeholder until real case studies are added
  to src/data/projects.js.
*/

const EASE_OUT = [0.22, 1, 0.36, 1]

/** Card width + layout, measured from the viewport so the card internals scale with it. */
function useMetrics() {
  const [m, setM] = useState({ cardW: 300, leftW: 340 })

  useEffect(() => {
    const calc = () => {
      const vw = window.innerWidth
      const pad = vw >= 1024 ? 32 : vw >= 640 ? 24 : 18
      const gap = vw >= 760 ? 20 : 14
      const cols = vw >= 1024 ? 4 : 2
      const rowW = Math.min(1280, vw - pad * 2)
      const cardW = Math.min(340, Math.max(140, Math.floor((rowW - gap * (cols - 1)) / cols) - 4))
      const leftW = vw >= 1024 ? Math.min(340, Math.round(rowW * 0.3)) : Math.min(360, rowW)
      setM({ cardW, leftW })
    }
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [])

  return m
}

function CardBody({ c }) {
  return (
    <>
      <span className="prj-num">{c.number}</span>
      <span className="prj-title">
        {c.titleLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </span>
      <span className="prj-tagline">{c.tagline}</span>
      <span className="prj-tools">
        {c.icons.length > 0
          ? c.icons.map((name) => (
              <img key={name} className="prj-icon" src={`/assets/icons/${name}.png`} alt="" loading="lazy" />
            ))
          : c.tags.map((tag) => (
              <span key={tag} className="prj-chip">
                {tag}
              </span>
            ))}
      </span>
    </>
  )
}

export default function Projects() {
  const reduce = useReducedMotion()
  const { cardW, leftW } = useMetrics()
  const [active, setActive] = useState(null)
  const selected = projectCategories.find((c) => c.id === active) || null

  const reveal = (delay = 0, y = 24) => ({
    initial: { opacity: reduce ? 1 : 0, y: reduce ? 0 : y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: reduce ? 0 : 0.9, ease: EASE_OUT, delay: reduce ? 0 : delay },
  })

  const maskLine = (delay) => ({
    initial: { y: reduce ? '0%' : '118%' },
    whileInView: { y: '0%' },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: reduce ? 0 : 0.95, ease: [0.75, 0, 0.24, 1], delay: reduce ? 0 : delay },
  })

  const cardIn = (i) => ({
    initial: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 56 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: reduce ? 0 : 0.75, ease: EASE_OUT, delay: reduce ? 0 : i * 0.1 },
  })

  return (
    <section id="work" className="projects" aria-labelledby="projects-title">
      <div className="prj-glow" aria-hidden="true" />
      <div className="prj-gridbg" aria-hidden="true" />

      <div className="prj-inner">
        <motion.span className="prj-kicker" {...reveal(0.05, 12)}>
          {projectsIntro.kicker}
        </motion.span>

        <h2 id="projects-title" className="prj-h2">
          <span className="prj-mask">
            <motion.span className="prj-light" {...maskLine(0.1)}>
              {projectsIntro.lineLight}
            </motion.span>
          </span>
          <span className="prj-mask">
            <motion.span className="prj-bold" {...maskLine(0.22)}>
              {projectsIntro.lineBold}
            </motion.span>
          </span>
        </h2>

        <motion.p className="prj-desc" {...reveal(0.35)}>
          {projectsIntro.description}
        </motion.p>

        <div className="prj-stage">
          <AnimatePresence mode="wait" initial={false}>
            {!selected && (
              <motion.div
                key="row"
                className="prj-row"
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: -48 }}
                transition={{ duration: reduce ? 0 : 0.4, ease: EASE_OUT }}
              >
                {projectCategories.map((c, i) => (
                  <motion.button
                    key={c.id}
                    type="button"
                    className="prj-card"
                    style={{
                      '--cw': `${cardW}px`,
                      width: cardW,
                      color: c.textColor,
                      backgroundImage: `url(${c.image})`,
                    }}
                    onClick={() => setActive(c.id)}
                    aria-label={`Open ${c.titleLines.join(' ')} projects`}
                    {...cardIn(i)}
                  >
                    <CardBody c={c} />
                  </motion.button>
                ))}
              </motion.div>
            )}

            {selected && (
              <motion.div
                key="split"
                className="prj-split"
                initial={reduce ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: 48 }}
                transition={{ duration: reduce ? 0 : 0.45, ease: EASE_OUT }}
              >
                <div className="prj-left" style={{ '--cw': `${leftW}px` }}>
                  <motion.article
                    className="prj-card prj-card-open"
                    style={{ color: selected.textColor, backgroundImage: `url(${selected.image})` }}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, x: -60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: reduce ? 0 : 0.7, ease: EASE_OUT }}
                    aria-label={selected.titleLines.join(' ')}
                  >
                    <CardBody c={selected} />
                  </motion.article>

                  <motion.button
                    type="button"
                    className="prj-back"
                    onClick={() => setActive(null)}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduce ? 0 : 0.6, ease: EASE_OUT, delay: reduce ? 0 : 0.15 }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 12H4M10 6l-6 6 6 6" />
                    </svg>
                    {projectsIntro.backLabel}
                  </motion.button>
                </div>

                <div className="prj-right">
                  <ul className="prj-projects" role="list">
                    {selected.projects.map((p, i) => (
                      <motion.li
                        key={p.id}
                        className="prj-project"
                        initial={reduce ? { opacity: 1 } : { opacity: 0, x: 56 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: reduce ? 0 : 0.7, ease: EASE_OUT, delay: reduce ? 0 : 0.12 + i * 0.12 }}
                      >
                        <span
                          className="prj-thumb"
                          aria-hidden="true"
                          style={{ backgroundImage: `url(${selected.image})` }}
                        />
                        <span className="prj-shade" aria-hidden="true" />
                        <span className="prj-project-in">
                          <span className="prj-badge">{p.status}</span>
                          <span className="prj-project-name">{p.title}</span>
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
