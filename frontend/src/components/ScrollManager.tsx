import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scrolls to #section links and to the top on page changes. */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])
  return null
}
