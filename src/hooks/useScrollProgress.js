import { useEffect, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

/**
 * How far an element has travelled through the viewport, 0..1 (rAF-throttled).
 * - mode 'pass' (default): 0 when the element's top reaches `start` × viewport height,
 *   1 when its bottom reaches `end` × viewport height.
 * - mode 'pin': for a tall wrapper with a sticky child; 0 when the wrapper's top hits the
 *   top of the viewport, 1 when its bottom reaches the bottom.
 * Returns null before mount and under reduced motion, so callers can render the final state
 * (pre-rendered HTML and reduced-motion users see everything).
 */
export function useScrollProgress(ref, { mode = 'pass', start = 0.85, end = 0.55 } = {}) {
  const reduced = useReducedMotion()
  const [progress, setProgress] = useState(null)

  useEffect(() => {
    if (reduced) {
      setProgress(null)
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p =
        mode === 'pin'
          ? -rect.top / Math.max(1, rect.height - vh)
          : (vh * start - rect.top) / Math.max(1, rect.height + vh * (start - end))
      setProgress(Math.min(1, Math.max(0, p)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ref, mode, start, end, reduced])

  return progress
}
