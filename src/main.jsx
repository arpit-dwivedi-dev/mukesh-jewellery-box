import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import '@fontsource/playfair-display/latin-500.css'
import '@fontsource/playfair-display/latin-600.css'
import '@fontsource/playfair-display/latin-700.css'
import '@fontsource/playfair-display/latin-500-italic.css'
import '@fontsource/jost/latin-400.css'
import '@fontsource/jost/latin-500.css'
import '@fontsource/jost/latin-600.css'
import './styles.css'
import App from './App'

/* global __HASH_ROUTER__ */
const container = document.getElementById('root')
const tree = (
  <React.StrictMode>
    {__HASH_ROUTER__ ? (
      <HashRouter>
        <App />
      </HashRouter>
    ) : (
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <App />
      </BrowserRouter>
    )}
  </React.StrictMode>
)

// Hydrate when this HTML was prerendered for the current URL; otherwise (404 fallback, preview build) render fresh.
const norm = (p) => p.replace(/\/+$/, '') || '/'
// Old /collection?category=… links redirect on the client, so their HTML can't be hydrated as-is.
const redirecting = new URLSearchParams(window.location.search).has('category')
if (!redirecting && container.dataset.path && norm(container.dataset.path) === norm(window.location.pathname)) {
  ReactDOM.hydrateRoot(container, tree)
} else {
  container.innerHTML = ''
  ReactDOM.createRoot(container).render(tree)
}
