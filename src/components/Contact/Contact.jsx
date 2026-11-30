import { useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { usePortfolio } from '../../context/PortfolioContext'
import './Contact.css'

const EASE_OUT = [0.22, 1, 0.36, 1]
const INITIAL_FORM = { name: '', email: '', phone: '', need: '', message: '' }

function ChannelIcon({ id }) {
  switch (id) {
    case 'email':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      )
    case 'phone':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      )
    case 'telegram':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      )
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      )
  }
}

export default function Contact() {
  const { contactChannels, contactForm, contactIntro, socialLinks, addMessage } = usePortfolio()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.2, once: true })
  const reduce = useReducedMotion()
  const show = reduce || inView

  const [values, setValues] = useState(INITIAL_FORM)
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const fade = (delay = 0, y = 28) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: show ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration: 0.8, delay, ease: EASE_OUT },
  })

  const onChange = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }))
    if (error) setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!values.name.trim() || !values.email.trim() || !values.need || !values.message.trim()) {
      setError('Please fill in your name, email, project type and message.')
      return
    }
    setError('')
    setSending(true)
    try {
      await addMessage({
        name: values.name,
        email: values.email,
        phone: values.phone,
        need: values.need,
        message: values.message,
      })
      setSent(true)
    } catch (err) {
      setError(err.message || 'Could not send your message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const handleReset = () => {
    setValues(INITIAL_FORM)
    setError('')
    setSent(false)
  }

  return (
    <section className="contact" id="contact" ref={ref} aria-labelledby="contact-title">
      <div className="ct-glow" aria-hidden="true" />
      <div className="ct-grid-bg" aria-hidden="true" />

      <div className="ct-inner">
        <div className="ct-info">
          <motion.span className="ct-kicker" {...fade(0.05, 16)}>{contactIntro.kicker}</motion.span>
          <motion.h2 id="contact-title" className="ct-h2" {...fade(0.14, 24)}>
            <span className="ct-light">{contactIntro.light}</span>
            <span className="ct-bold">{contactIntro.bold}</span>
          </motion.h2>
          <motion.p className="ct-desc" {...fade(0.24, 22)}>{contactIntro.text}</motion.p>

          <motion.div className="ct-channels" {...fade(0.34, 24)}>
            {contactChannels.map((ch) => (
              <a
                key={ch.id}
                className="ct-channel"
                href={ch.href}
                target={ch.external ? '_blank' : undefined}
                rel={ch.external ? 'noopener noreferrer' : undefined}
              >
                <span className="ct-icon"><ChannelIcon id={ch.id} /></span>
                <span className="ct-ch-meta">
                  <span className="ct-ch-label">{ch.label}</span>
                  <span className="ct-ch-value">{ch.value}</span>
                </span>
                <span className="ct-arrow" aria-hidden="true">&#8599;</span>
              </a>
            ))}
          </motion.div>

          <motion.ul className="ct-socials" {...fade(0.44, 20)}>
            {socialLinks.map((s) => (
              <li key={s.id}>
                <a className="ct-social" href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label} <span aria-hidden="true">&#8599;</span>
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          className="ct-card"
          initial={reduce ? false : { opacity: 0, y: 36 }}
          animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
          transition={{ duration: 0.85, delay: 0.2, ease: EASE_OUT }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {!sent ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
                noValidate
              >
                <h3 className="ct-card-title">{contactForm.heading}</h3>

                <div className="ct-fields">
                  <div className="ct-field">
                    <label htmlFor="ct-name">{contactForm.nameLabel}</label>
                    <input
                      id="ct-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder={contactForm.namePlaceholder}
                      value={values.name}
                      onChange={onChange('name')}
                    />
                  </div>

                  <div className="ct-field">
                    <label htmlFor="ct-email">{contactForm.emailLabel}</label>
                    <input
                      id="ct-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder={contactForm.emailPlaceholder}
                      value={values.email}
                      onChange={onChange('email')}
                    />
                  </div>

                  <div className="ct-field">
                    <label htmlFor="ct-phone">{contactForm.phoneLabel}</label>
                    <input
                      id="ct-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder={contactForm.phonePlaceholder}
                      value={values.phone}
                      onChange={onChange('phone')}
                    />
                  </div>

                  <div className="ct-field">
                    <label htmlFor="ct-need">{contactForm.needLabel}</label>
                    <select
                      id="ct-need"
                      name="need"
                      required
                      value={values.need}
                      onChange={onChange('need')}
                    >
                      <option value="" disabled>{contactForm.needPlaceholder}</option>
                      {contactForm.needOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div className="ct-field ct-field-full">
                    <label htmlFor="ct-message">{contactForm.messageLabel}</label>
                    <textarea
                      id="ct-message"
                      name="message"
                      required
                      rows={4}
                      placeholder={contactForm.messagePlaceholder}
                      value={values.message}
                      onChange={onChange('message')}
                    />
                  </div>
                </div>

                {error && <p className="ct-error" role="alert">{error}</p>}

                <button type="submit" className="ct-submit" disabled={sending}>
                  {sending ? 'Sending...' : contactForm.submitLabel} {!sending && <span aria-hidden="true">&rarr;</span>}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                className="ct-success"
                role="status"
                aria-live="polite"
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
              >
                <div className="ct-success-badge" aria-hidden="true">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3>{contactForm.successTitle}</h3>
                <p>{contactForm.successText}</p>
                <button type="button" className="ct-reset" onClick={handleReset}>
                  {contactForm.resetLabel}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
