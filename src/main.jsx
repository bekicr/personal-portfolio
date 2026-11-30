import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import Admin from './components/Admin/Admin'
import { PortfolioProvider } from './context/PortfolioContext'
import './index.css'

function isAdminPath() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  return path === '/admin' || path.endsWith('/admin')
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PortfolioProvider>
      {isAdminPath() ? <Admin /> : <App />}
    </PortfolioProvider>
  </StrictMode>
)
