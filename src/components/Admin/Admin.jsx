import { useEffect, useState } from 'react'
import { usePortfolio } from '../../context/PortfolioContext'
import AdminLogin from './AdminLogin'
import InboxPanel from './panels/InboxPanel'
import WorkPanel from './panels/WorkPanel'
import ServicesPanel from './panels/ServicesPanel'
import ToolsPanel from './panels/ToolsPanel'
import AboutPanel from './panels/AboutPanel'
import SettingsPanel from './panels/SettingsPanel'
import './Admin.css'

const TABS = [
  { id: 'inbox', label: 'Inbox' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'tools', label: 'Tools' },
  { id: 'about', label: 'About & CV' },
  { id: 'settings', label: 'Hero, Contact & Settings' },
]

export default function Admin() {
  const { adminUser, messages, logoutAdmin, resetToDefaults, saveStatus } = usePortfolio()
  const [tab, setTab] = useState('inbox')
  const [toast, setToast] = useState('')

  const unreadCount = messages.filter((m) => m.status === 'unread').length

  useEffect(() => {
    document.body.classList.remove('has-custom-cursor')
    document.body.style.overflow = ''
  }, [])

  const notify = (msg) => {
    setToast(msg)
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 2400)
  }

  const handleReset = () => {
    resetToDefaults()
    notify('Restored default portfolio content')
  }

  return (
    <div className="admin-root">
      <div className="adm-glow" aria-hidden="true" />
      <div className="adm-grid-bg" aria-hidden="true" />

      {!adminUser ? (
        <AdminLogin />
      ) : (
        <div className="adm-shell">
          <aside className="adm-sidebar">
            <div className="adm-brand">
              <div className="adm-brand-name">BEREKET<span>.</span></div>
              <div className="adm-brand-tag">Admin Portal</div>
            </div>

            <ul className="adm-nav" role="tablist" aria-label="Admin sections">
              {TABS.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === t.id}
                    className={`adm-nav-btn${tab === t.id ? ' is-active' : ''}`}
                    onClick={() => setTab(t.id)}
                  >
                    <span className="adm-nav-left">{t.label}</span>
                    {t.id === 'inbox' && unreadCount > 0 && <span className="adm-badge">{unreadCount}</span>}
                  </button>
                </li>
              ))}
            </ul>

            <div className="adm-side-foot">
              <div className="adm-user-pill">{adminUser.email}</div>
              <button type="button" className="adm-btn adm-btn-line adm-btn-sm" onClick={logoutAdmin}>
                Log out
              </button>
            </div>
          </aside>

          <div className="adm-main">
            <header className="adm-topbar">
              <div className="adm-top-left">
                <h1 className="adm-top-title">{TABS.find((t) => t.id === tab)?.label}</h1>
                <span className="adm-mode-pill">{saveStatus}</span>
              </div>

              <div className="adm-top-actions">
                <button type="button" className="adm-btn adm-btn-line adm-btn-sm" onClick={handleReset}>
                  Reset Defaults
                </button>
                <a href="/" className="adm-btn adm-btn-mint adm-btn-sm">
                  View Live Site &#8599;
                </a>
                <button type="button" className="adm-btn adm-btn-danger adm-btn-sm" onClick={logoutAdmin}>
                  Log out
                </button>
              </div>
            </header>

            <div className="adm-mobile-tabs" role="tablist" aria-label="Admin sections mobile">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  className={`adm-nav-btn${tab === t.id ? ' is-active' : ''}`}
                  onClick={() => setTab(t.id)}
                >
                  <span>{t.label}</span>
                  {t.id === 'inbox' && unreadCount > 0 && <span className="adm-badge">{unreadCount}</span>}
                </button>
              ))}
            </div>

            <main className="adm-content">
              {tab === 'inbox' && <InboxPanel notify={notify} />}
              {tab === 'work' && <WorkPanel notify={notify} />}
              {tab === 'services' && <ServicesPanel notify={notify} />}
              {tab === 'tools' && <ToolsPanel notify={notify} />}
              {tab === 'about' && <AboutPanel notify={notify} />}
              {tab === 'settings' && <SettingsPanel notify={notify} />}
            </main>
          </div>
        </div>
      )}

      {toast && <div className="adm-toast" role="status">{toast}</div>}
    </div>
  )
}
