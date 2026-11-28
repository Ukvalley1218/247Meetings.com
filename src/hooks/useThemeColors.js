import { useEffect, useState } from 'react'

/**
 * Reads CSS custom properties (design tokens) as real colour values, and
 * re-reads them when the theme changes. Needed for SVG charts, which cannot
 * rely on var() inside attributes in every browser. Empty strings until mounted.
 */
export function useThemeColors(names) {
  const [colors, setColors] = useState(() => Object.fromEntries(names.map((name) => [name, ''])))

  useEffect(() => {
    const update = () => {
      const styles = getComputedStyle(document.querySelector(".control-room") ?? document.documentElement)
      setColors(Object.fromEntries(names.map((name) => [name, styles.getPropertyValue(`--${name}`).trim()])))
    }
    update()
    const observer = new MutationObserver(update)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', update)
    return () => {
      observer.disconnect()
      mq.removeEventListener('change', update)
    }
    // names is a static list per component
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return colors
}
