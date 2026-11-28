import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scrolls to the top on page change, or to the #hash target when one is present. */
export default function ScrollManager() {
  const { pathname, search, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, search, hash])

  return null
}
