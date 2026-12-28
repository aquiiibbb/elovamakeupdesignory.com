import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import data from '../seo.json'

export default function Seo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const page = data[path] || data['/']
    document.title = page.title
    const set = (sel, value, attr = 'content') =>
      document.querySelector(sel)?.setAttribute(attr, value)
    set('meta[name="description"]', page.description)
    set('meta[name="keywords"]', page.keywords)
    set('meta[property="og:title"]', page.title)
    set('meta[property="og:description"]', page.description)
    const link = document.querySelector('link[rel="canonical"]')
    if (link) {
      const url = new URL(path, link.href).href
      link.href = url
      set('meta[property="og:url"]', url)
    }
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}
