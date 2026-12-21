import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './i18n'
import { initializeFeatureFlags } from './flagsmithClient'
import App from './App.tsx'

void initializeFeatureFlags().catch((error: unknown) => {
  console.error('Unable to initialize Flagsmith:', error)
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
