import { useState } from 'react'
import { usePortfolio } from '../../context/PortfolioContext'

export default function AdminLogin() {
  const { loginAdmin } = usePortfolio()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!email.trim() || !password) {
      setError('Enter your admin email and password.')
      return
    }
    setError('')
    setBusy(true)
    try {
      await loginAdmin(email.trim(), password)
    } catch (err) {
      setError(err.message || 'Sign in failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="adm-login-wrap">
      <div className="adm-login-card">
        <span className="adm-kicker">PORTFOLIO CMS</span>
        <h1 className="adm-login-h1">
          Admin <em>Portal</em>
        </h1>
        <p className="adm-sub">
          Sign in to manage inbox messages, projects, services, tools, About &amp; CV, and contact details.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="adm-field" style={{ marginBottom: 14 }}>
            <label htmlFor="adm-email">Admin email</label>
            <input
              id="adm-email"
              type="email"
              autoComplete="username"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="adm-field">
            <label htmlFor="adm-pw">Password</label>
            <div className="adm-pw-wrap">
              <input
                id="adm-pw"
                type={showPw ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="adm-pw-toggle"
                onClick={() => setShowPw((v) => !v)}
              >
                {showPw ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {error && <p className="adm-error" role="alert">{error}</p>}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 22 }}>
            <button type="submit" className="adm-btn adm-btn-mint" disabled={busy} style={{ width: '100%', padding: '13px 20px' }}>
              {busy ? 'Signing in…' : 'Sign in to Admin →'}
            </button>
            <a href="/" className="adm-btn adm-btn-line" style={{ width: '100%' }}>
              &larr; Back to portfolio
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}
