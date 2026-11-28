import { useEffect, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

/**
 * Counts every number inside `value` up from 0 once `active` is true.
 * Works on mixed strings: "24h + 1h" → "0h + 0h" … "24h + 1h".
 * Shows the final value until it starts, so pre-rendered HTML has the real numbers.
 */
export function useCountUp(value, active, duration = 1400) {
  const reduced = useReducedMotion()
  const [progress, setProgress] = useState(1)

  useEffect(() => {
    if (!active || reduced) return
    let frame
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      setProgress(1 - Math.pow(1 - t, 3)) // ease-out cubic
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, reduced, duration])

  // Numbers may use thousands separators ("1,000"); keep the formatting while counting.
  return value.replace(/\d{1,3}(?:,\d{3})+|\d+/g, (match) => {
    const current = Math.round(Number(match.replace(/,/g, '')) * progress)
    return match.includes(',') ? current.toLocaleString('en-US') : String(current)
  })
}
