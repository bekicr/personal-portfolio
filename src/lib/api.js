/**
 * Tiny fetch wrapper for the PHP + MySQL API in /api.
 *
 * Base URL comes from VITE_API_BASE so the same code works in dev
 * (Vite proxies "/api" to XAMPP) and in a production build served by Apache.
 */
const RAW_BASE = import.meta.env.VITE_API_BASE || '/api'
const API_BASE = RAW_BASE.replace(/\/+$/, '')
const TOKEN_KEY = 'bereket_admin_token'

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || ''
  } catch {
    return ''
  }
}

export function setToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
  } catch {}
}

export async function api(path, { method = 'GET', body, auth = false } = {}) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (auth) {
    const token = getToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  let res
  try {
    res = await fetch(`${API_BASE}/${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('Cannot reach the PHP API. Start Apache + MySQL in XAMPP.')
  }

  let data = null
  try {
    data = await res.json()
  } catch {}

  // data === null means the endpoint did not return JSON (e.g. the static host
  // answered /api/* with index.html). Treat it as unavailable so callers fall
  // back to the bundled default content instead of crashing.
  if (!res.ok || data === null || (data && data.ok === false)) {
    throw new Error((data && data.error) || `Request failed (${res.status}).`)
  }
  return data
}

/** Upload one file and return its public URL. */
export async function uploadFile(file) {
  const form = new FormData()
  form.append('file', file)
  const headers = {}
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  let res
  try {
    res = await fetch(`${API_BASE}/upload.php`, { method: 'POST', headers, body: form })
  } catch {
    throw new Error('Cannot reach the upload API. Is XAMPP running?')
  }

  const data = await res.json().catch(() => null)
  if (!res.ok || !data || data.ok === false) {
    throw new Error((data && data.error) || 'Upload failed.')
  }
  return data.url
}
