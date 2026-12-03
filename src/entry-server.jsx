// Build-time renderer used by scripts/prerender.mjs (never shipped to the browser).
import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'
export { getMeta, ROUTES, SITE_URL } from './seo/meta'

export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>,
  )
}
