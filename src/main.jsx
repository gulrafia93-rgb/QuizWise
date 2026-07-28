import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import ErrorBoundary from './components/ErrorBoundary.jsx'

const rootElement = document.getElementById('root')

try {
  const { AuthProvider } = await import('./context/AuthContext.jsx')
  const { ThemeProvider } = await import('./context/ThemeContext.jsx')
  const { default: App } = await import('./App.jsx')

  createRoot(rootElement).render(
    <StrictMode>
      <ErrorBoundary>
        <ThemeProvider>
          <BrowserRouter>
            <AuthProvider>
              <App />
            </AuthProvider>
          </BrowserRouter>
        </ThemeProvider>
      </ErrorBoundary>
    </StrictMode>,
  )
} catch (err) {
  console.error('QuizWise failed to start:', err)
  rootElement.innerHTML = `
    <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:1rem;font-family:sans-serif;">
      <div style="text-align:center;max-width:24rem;">
        <h1 style="font-size:1.5rem;font-weight:bold;color:#111827;margin-bottom:0.5rem;">Configuration Error</h1>
        <p style="color:#6b7280;">${err.message || 'QuizWise could not start. Please check your environment configuration.'}</p>
      </div>
    </div>
  `
}