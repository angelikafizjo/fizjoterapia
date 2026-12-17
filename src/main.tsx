import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

document.documentElement.classList.add('js-enabled')

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('The root element was not found.')
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

if (import.meta.env.DEV) {
  createRoot(rootElement).render(app)
} else {
  hydrateRoot(rootElement, app)
}
