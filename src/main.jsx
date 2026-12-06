import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The production build prerenders the page into #root (scripts/prerender.mjs),
// so the content reads without JavaScript; hydrate it. The dev server serves
// an empty #root; render it.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
