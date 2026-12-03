// Applies page meta (from src/seo/meta.js) to <head> during client-side navigation.
// The first page load already has these tags baked in by the prerender step.
function upsert(selector, create, set) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  set(el)
}
const meta = (attr, key) => () => {
  const m = document.createElement('meta')
  m.setAttribute(attr, key)
  return m
}

export function applyMeta(m) {
  document.title = m.title
  const pairs = [
    ['name', 'description', m.description],
    ['property', 'og:title', m.title],
    ['property', 'og:description', m.description],
    ['property', 'og:image', m.image],
    ['name', 'twitter:title', m.title],
    ['name', 'twitter:description', m.description],
    ['name', 'twitter:image', m.image],
    ['name', 'robots', m.noindex ? 'noindex, follow' : 'index, follow'],
  ]
  for (const [attr, key, value] of pairs) {
    if (!value) continue
    upsert(`meta[${attr}="${key}"]`, meta(attr, key), (el) => (el.content = value))
  }
  const url = m.canonical || window.location.origin + window.location.pathname
  upsert('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), (el) => (el.href = url))
  upsert('meta[property="og:url"]', meta('property', 'og:url'), (el) => (el.content = url))
}
