import { useEffect } from 'react'

function setTag(selector, create) {
  let tag = document.head.querySelector(selector)
  if (!tag) {
    tag = create()
    document.head.appendChild(tag)
  }
  return tag
}

// Sets the page <title>, meta description and canonical URL for each route.
export function useSeo(title, description) {
  useEffect(() => {
    document.title = title
    if (description) {
      setTag('meta[name="description"]', () => {
        const m = document.createElement('meta')
        m.name = 'description'
        return m
      }).content = description
    }
    // Each page points search engines at its own clean URL (no query string or hash)
    const url = window.location.origin + window.location.pathname
    setTag('link[rel="canonical"]', () => {
      const l = document.createElement('link')
      l.rel = 'canonical'
      return l
    }).href = url
    setTag('meta[property="og:url"]', () => {
      const m = document.createElement('meta')
      m.setAttribute('property', 'og:url')
      return m
    }).content = url
  }, [title, description])
}
