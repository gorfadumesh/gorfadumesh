import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/unbounded/wght.css'
import '@fontsource-variable/outfit/wght.css'
import './styles/index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Production HTML is prerendered (scripts/prerender.mjs) → hydrate it. In `vite dev` #root is empty → render.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
