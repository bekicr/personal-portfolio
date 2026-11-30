import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { usePortfolio } from '../../context/PortfolioContext'
import './Work.css'

const EASE_OUT = [0.22, 1, 0.36, 1]

export default function Work() {
  const { categories, projects: allProjects, workIntro, tools } = usePortfolio()
  const projects = allProjects.filter((p) => p.published !== false && p.sample !== true)
  const toolById = Object.fromEntries(tools.map((t) => [t.id, t]))
  const catLabel = (id) => categories.find((c) => c.id === id)?.label || id
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.2, once: true })
  const reduce = useReducedMotion()
  const show = reduce || inView
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null)

  const list = filter === 'all' ? projects : projects.filter((p) => p.category === filter)
  const counts = (id) => (id === 'all' ? projects.length : projects.filter((p) => p.category === id).length)

  return (
    <section className="work" id="work" ref={ref}>
      <div className="wk-glow" />
      <div className="wk-grid-bg" />
      <div className="wk-inner">
        <motion.div
          className="wk-head"
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
        >
          <span className="wk-kicker">{workIntro.kicker}</span>
          <h2 className="wk-h2">
            <span className="wk-light">{workIntro.light}</span>
            <span className="wk-bold">{workIntro.bold}</span>
          </h2>
          <p>{workIntro.text}</p>
        </motion.div>

        <motion.div
          className="wk-tabs"
          role="tablist"
          aria-label="Filter projects"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT }}
        >
          {categories.filter((c) => counts(c.id) > 0).map((c) => (
            <button key={c.id} role="tab" aria-selected={filter === c.id} className={`wk-tab${filter === c.id ? ' is-active' : ''}`} onClick={() => setFilter(c.id)}>
              {c.label}<sup>{counts(c.id)}</sup>
            </button>
          ))}
        </motion.div>

        <motion.div className="wk-cards" layout>
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.button
                layout
                type="button"
                key={p.id}
                className={`wk-card${p.image ? '' : ' wk-card--text'}`}
                initial={reduce ? false : { opacity: 0, y: 40, scale: 0.96 }}
                animate={show ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.96 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.6, delay: show ? 0.2 + i * 0.07 : 0, ease: EASE_OUT }}
                onClick={() => setOpen(p)}
                aria-label={`Open project: ${p.title}`}
              >
                {p.image && (
                  <span className="wk-media">
                    <img src={p.image} alt="" loading="lazy" />
                    <span className="wk-view">View project <i>&rarr;</i></span>
                  </span>
                )}
                <span className="wk-meta">
                  <span className="wk-cat">{catLabel(p.category)}</span>
                  <span className="wk-title">{p.title}</span>
                  {!p.image && <span className="wk-description">{p.description}</span>}
                  {!p.image && <span className="wk-text-action">Open project <i>&rarr;</i></span>}
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {list.length === 0 && <p className="wk-empty">Projects coming soon.</p>}
      </div>

      <AnimatePresence>
        {open && <Modal project={open} categoryLabel={catLabel(open.category)} tools={tools} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  )
}

function Modal({ project: p, categoryLabel, tools, onClose }) {
  const closeRef = useRef(null)
  const toolById = Object.fromEntries(tools.map((tool) => [tool.id, tool]))
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <motion.div className="wk-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onClick={onClose}>
      <motion.div
        className="wk-modal" role="dialog" aria-modal="true" aria-label={p.title}
        initial={{ opacity: 0, y: 50, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.4, ease: EASE_OUT }} onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} className="wk-close" onClick={onClose} aria-label="Close">&times;</button>
        <div className={`wk-m-media${p.image || p.video ? '' : ' wk-m-no-image'}`}>
          {p.video ? (
            <video src={p.video} poster={p.image || undefined} controls playsInline />
          ) : p.image ? (
            <img src={p.image} alt={p.title} />
          ) : (
            <div className="wk-m-project-title">
              <span>{categoryLabel} project</span>
              <strong>{p.title}</strong>
            </div>
          )}
        </div>
        <div className="wk-m-body">
          <span className="wk-cat">{categoryLabel}{p.year ? ` · ${p.year}` : ''}</span>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          {p.tools?.length > 0 && (
            <div className="wk-m-tools">
              <span className="wk-m-label">Tools used</span>
              <ul>
                {p.tools.map((id) => toolById[id] && (
                  <li key={id}><img src={toolById[id].icon} alt="" /><span>{toolById[id].name}</span></li>
                ))}
              </ul>
            </div>
          )}
          <div className="wk-project-links">
            {p.demoUrl && (
              <a className="wk-btn" href={p.demoUrl} target="_blank" rel="noopener noreferrer">
                Visit live demo <i>&#8599;</i>
              </a>
            )}
            {p.link?.url && (
              <a className="wk-btn" href={p.link.url} target="_blank" rel="noopener noreferrer">
                {p.link.label} <i>&#8599;</i>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
