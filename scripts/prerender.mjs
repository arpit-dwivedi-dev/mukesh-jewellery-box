// Build step: turns every route into a real HTML file with its own <title>, meta tags, canonical URL,
// structured data and fully rendered content — so search engines see each page without running JavaScript.
// Runs after `vite build` (client) and `vite build --ssr src/entry-server.jsx --outDir dist-ssr`.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const { render, getMeta, ROUTES, SITE_URL } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function headTags(m) {
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    m.canonical && `<link rel="canonical" href="${m.canonical}" />`,
    `<meta name="robots" content="${m.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    m.canonical && `<meta property="og:url" content="${m.canonical}" />`,
    `<meta property="og:image" content="${m.image}" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${m.image}" />`,
  ]
    .filter(Boolean)
    .join('\n    ')
}

function buildPage(url, { hydrate = true } = {}) {
  const m = getMeta(url)
  const jsonLd = (m.jsonLd || [])
    .map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`)
    .join('\n    ')
  const app = render(url)
  if (!template.includes('<!--seo:start-->') || !template.includes('<!--app-html-->')) {
    throw new Error('index.html is missing the <!--seo:start--> or <!--app-html--> markers')
  }
  return template
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, headTags(m))
    .replace('<!--seo:jsonld-->', jsonLd)
    .replace('<div id="root"><!--app-html--></div>', `<div id="root"${hydrate ? ` data-path="${url}"` : ''}>${app}</div>`)
}

// GitHub Pages serves /about from about.html and /product/x from product/x.html (no redirects).
for (const url of ROUTES) {
  const file = url === '/' ? 'index.html' : `${url.slice(1)}.html`
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, buildPage(url))
}

// 404 page (also the fallback for any URL without its own file); the app re-renders it for the real URL.
fs.writeFileSync(path.join(dist, '404.html'), buildPage('/__not-found__', { hydrate: false }))

// sitemap.xml
const today = new Date().toISOString().slice(0, 10)
const priority = (u) =>
  u === '/' ? '1.0' : ['/collection', '/bulk-orders', '/jewellery-box-shop-chowk-lucknow'].includes(u) ? '0.9' : u.startsWith('/product/') ? '0.7' : u.split('/').length === 2 && !['/about', '/contact'].includes(u) ? '0.8' : '0.6'
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((u) => `  <url><loc>${u === '/' ? SITE_URL + '/' : SITE_URL + u}</loc><lastmod>${today}</lastmod><priority>${priority(u)}</priority></url>`).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log(`Prerendered ${ROUTES.length} pages + 404.html + sitemap.xml`)
