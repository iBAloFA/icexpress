import { Component, StrictMode } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { SiteProvider } from './lib/store'
import './styles/global.css'

class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state: { error: Error | null } = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack)
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: '2rem',
          background: '#f4f0e6',
          color: '#1d2a1f',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ maxWidth: 460 }}>
          <h1 style={{ fontSize: '1.4rem', marginBottom: '0.6rem' }}>This page hit a snag.</h1>
          <p style={{ lineHeight: 1.6, marginBottom: '1.2rem' }}>
            Reload to pick up the latest build. If it keeps happening, the content saved in this browser may be from an
            older version of the site.
          </p>
          <button
            type="button"
            onClick={() => location.reload()}
            style={{
              padding: '0.7rem 1.2rem',
              borderRadius: 999,
              border: 0,
              background: '#1d2a1f',
              color: '#f4f0e6',
              fontSize: '0.95rem',
              cursor: 'pointer',
            }}
          >
            Reload page
          </button>
        </div>
      </div>
    )
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <HashRouter>
        <SiteProvider>
          <App />
        </SiteProvider>
      </HashRouter>
    </ErrorBoundary>
  </StrictMode>,
)
