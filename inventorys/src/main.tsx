import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import flagsmith from '@flagsmith/flagsmith'
import './index.css'
import './i18n'
import App from './App.tsx'

const flagsmithEnvironmentID = import.meta.env.VITE_FLAGSMITH_ENVIRONMENT_KEY
if (flagsmithEnvironmentID) {
  void flagsmith.init({
    environmentID: flagsmithEnvironmentID,
    api: import.meta.env.VITE_FLAGSMITH_API_URL || 'http://100.122.74.71:38764/api/v1/',
    cacheFlags: true,
    enableAnalytics: false,
    onError: (error) => console.error('Unable to connect to Flagsmith:', error),
  }).catch((error: unknown) => {
    console.error('Unable to initialize Flagsmith:', error)
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
