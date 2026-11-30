import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { profile as defaultProfile, navLinks as defaultNavLinks, hero as defaultHero } from '../data/site'
import { services as defaultServices, servicesIntro as defaultServicesIntro } from '../data/services'
import { tools as defaultTools, toolsIntro as defaultToolsIntro } from '../data/tools'
import { categories as defaultCategories, projects as defaultProjects, workIntro as defaultWorkIntro } from '../data/projects'
import { about as defaultAbout } from '../data/about'
import {
  contactIntro as defaultContactIntro,
  contactChannels as defaultContactChannels,
  socialLinks as defaultSocialLinks,
  contactForm as defaultContactForm,
  footerData as defaultFooterData,
} from '../data/contact'
import { api, getToken, setToken } from '../lib/api'

const SAVE_DEBOUNCE = 700

// Sections that live in the MySQL `content` table (one row each).
const CONTENT_KEYS = [
  'profile',
  'navLinks',
  'hero',
  'servicesIntro',
  'services',
  'toolsIntro',
  'tools',
  'workIntro',
  'categories',
  'projects',
  'about',
  'contactIntro',
  'contactChannels',
  'socialLinks',
  'contactForm',
  'footerData',
]

function buildDefaultState() {
  return {
    profile: defaultProfile,
    navLinks: defaultNavLinks,
    hero: defaultHero,
    servicesIntro: defaultServicesIntro,
    services: defaultServices,
    toolsIntro: defaultToolsIntro,
    tools: defaultTools,
    workIntro: defaultWorkIntro,
    categories: defaultCategories,
    projects: defaultProjects,
    about: defaultAbout,
    contactIntro: defaultContactIntro,
    contactChannels: defaultContactChannels,
    socialLinks: defaultSocialLinks,
    contactForm: defaultContactForm,
    footerData: defaultFooterData,
    messages: [],
  }
}

const PortfolioContext = createContext(null)

export function PortfolioProvider({ children }) {
  // Start from the bundled defaults so the page paints instantly, then
  // replace with whatever is stored in MySQL once the API answers.
  const [data, setData] = useState(buildDefaultState)
  const [adminUser, setAdminUser] = useState(null)
  const [saveStatus, setSaveStatus] = useState('Connecting…')

  const dataRef = useRef(data)
  const authedRef = useRef(false)
  const dirtyRef = useRef(new Set())
  const timerRef = useRef(null)

  useEffect(() => {
    dataRef.current = data
  }, [data])

  useEffect(() => {
    authedRef.current = !!adminUser
  }, [adminUser])

  const flush = async () => {
    const keys = [...dirtyRef.current]
    dirtyRef.current.clear()
    if (!keys.length || !authedRef.current) return

    const sections = {}
    keys.forEach((key) => {
      sections[key] = dataRef.current[key]
    })

    setSaveStatus('Saving…')
    try {
      await api('content.php', { method: 'PUT', body: { sections }, auth: true })
      setSaveStatus('Saved to database')
    } catch (err) {
      setSaveStatus('Not saved — ' + err.message)
    }
  }

  const scheduleFlush = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(flush, SAVE_DEBOUNCE)
  }

  const queue = (keys) => {
    keys.forEach((key) => {
      if (CONTENT_KEYS.includes(key)) dirtyRef.current.add(key)
    })
    scheduleFlush()
  }

  const loadMessages = async () => {
    try {
      const res = await api('messages.php', { auth: true })
      setData((prev) => ({ ...prev, messages: res.messages || [] }))
    } catch {}
  }

  // Initial load: pull saved content, then restore any existing session.
  useEffect(() => {
    let alive = true

    ;(async () => {
      try {
        const res = await api('content.php')
        if (alive) {
          setData((prev) => ({ ...prev, ...(res.content || {}) }))
          setSaveStatus('Connected to database')
        }
      } catch {
        if (alive) setSaveStatus('Preview mode — database offline')
      }

      if (getToken()) {
        try {
          const me = await api('auth.php?action=me', { auth: true })
          if (!alive) return
          if (me.user) {
            setAdminUser(me.user)
            loadMessages()
          } else {
            setToken('')
          }
        } catch {
          setToken('')
          if (alive) setAdminUser(null)
        }
      }
    })()

    return () => {
      alive = false
    }
  }, [])

  const updateKey = (key, value) => {
    setData((prev) => ({
      ...prev,
      [key]: typeof value === 'function' ? value(prev[key]) : value,
    }))
    queue([key])
  }

  const updatePatch = (patch) => {
    setData((prev) => ({ ...prev, ...patch }))
    queue(Object.keys(patch))
  }

  const addMessage = async ({ name, email, phone, need, message }) => {
    const res = await api('messages.php', {
      method: 'POST',
      body: { name, email, phone, need, message },
    })
    if (res && res.message) {
      setData((prev) => ({ ...prev, messages: [res.message, ...(prev.messages || [])] }))
    }
    return res && res.message
  }

  const updateMessageStatus = async (id, status) => {
    setData((prev) => ({
      ...prev,
      messages: (prev.messages || []).map((m) => (m.id === id ? { ...m, status } : m)),
    }))
    try {
      await api('messages.php', { method: 'PUT', body: { id, status }, auth: true })
    } catch {}
  }

  const deleteMessage = async (id) => {
    setData((prev) => ({
      ...prev,
      messages: (prev.messages || []).filter((m) => m.id !== id),
    }))
    try {
      await api(`messages.php?id=${encodeURIComponent(id)}`, { method: 'DELETE', auth: true })
    } catch {}
  }

  const resetToDefaults = () => {
    const fresh = buildDefaultState()
    const { messages, ...sections } = fresh
    setData((prev) => ({ ...prev, ...sections }))
    dirtyRef.current.clear()

    if (authedRef.current) {
      setSaveStatus('Saving…')
      api('content.php', { method: 'PUT', body: { sections }, auth: true })
        .then(() => setSaveStatus('Saved to database'))
        .catch((err) => setSaveStatus('Not saved — ' + err.message))
    }
  }

  const loginAdmin = async (email, password) => {
    const res = await api('auth.php', { method: 'POST', body: { action: 'login', email, password } })
    setToken(res.token)
    setAdminUser(res.user)
    setSaveStatus('Connected to database')
    await loadMessages()
  }

  const logoutAdmin = async () => {
    try {
      await api('auth.php', { method: 'POST', body: { action: 'logout' }, auth: true })
    } catch {}
    setToken('')
    setAdminUser(null)
    setData((prev) => ({ ...prev, messages: [] }))
  }

  const changePassword = async (password) => {
    await api('auth.php', { method: 'POST', body: { action: 'password', password }, auth: true })
  }

  return (
    <PortfolioContext.Provider
      value={{
        ...data,
        adminUser,
        updateKey,
        updatePatch,
        addMessage,
        updateMessageStatus,
        deleteMessage,
        resetToDefaults,
        loginAdmin,
        logoutAdmin,
        changePassword,
        saveStatus,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext)
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider')
  return ctx
}
