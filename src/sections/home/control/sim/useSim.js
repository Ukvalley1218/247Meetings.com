import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * Shared state for the home-page simulators.
 * Returns { ref, onScreen, reduced }. `onScreen` starts false (SSR-safe) and follows an
 * IntersectionObserver; `reduced` follows prefers-reduced-motion.
 */
export function useSimVisibility() {
  const ref = useRef(null)
  const [onScreen, setOnScreen] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setOnScreen(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.15 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, onScreen, reduced }
}

/** Calls `callback` every `ms` while `active`. The latest callback is always used. */
export function useTicker(callback, ms, active) {
  const saved = useRef(callback)
  useEffect(() => {
    saved.current = callback
  })
  useEffect(() => {
    if (!active) return
    const id = setInterval(() => saved.current(), ms)
    return () => clearInterval(id)
  }, [ms, active])
}

/** Small deterministic pseudo-random sequence, so server and client renders match. */
export function seeded(n) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}
