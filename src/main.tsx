import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

history.scrollRestoration = 'manual'

const navigationEntry = performance.getEntriesByType('navigation')[0] as
  | PerformanceNavigationTiming
  | undefined

window.addEventListener('pageshow', (event) => {
  if (
    event.persisted ||
    navigationEntry?.type === 'reload' ||
    navigationEntry?.type === 'back_forward'
  ) {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
