import { useCallback } from 'react'

/**
 * Gentle 3D hover tilt for a card. Spread the returned handlers on an element with the
 * `.tilt` class; it writes --tx/--ty (degrees) from the pointer position. Mouse only, so
 * touch scrolling is unaffected; reduced motion is handled in CSS.
 */
export function useTilt(max = 6) {
  const onPointerMove = useCallback(
    (event) => {
      if (event.pointerType !== 'mouse') return
      const el = event.currentTarget
      const r = el.getBoundingClientRect()
      const x = (event.clientX - r.left) / r.width - 0.5
      const y = (event.clientY - r.top) / r.height - 0.5
      el.style.setProperty('--ty', `${(x * max * 2).toFixed(2)}deg`)
      el.style.setProperty('--tx', `${(-y * max * 2).toFixed(2)}deg`)
    },
    [max],
  )
  const onPointerLeave = useCallback((event) => {
    event.currentTarget.style.setProperty('--tx', '0deg')
    event.currentTarget.style.setProperty('--ty', '0deg')
  }, [])
  return { onPointerMove, onPointerLeave }
}
