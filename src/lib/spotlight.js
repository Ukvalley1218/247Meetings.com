/**
 * Pointer handlers for the `.spotlight` card glow (index.css).
 * Spread on any element: <div className="spotlight" {...spotlightHandlers}>.
 * Writes CSS variables directly, so moving the mouse never re-renders React.
 */
export const spotlightHandlers = {
  onPointerMove(event) {
    if (event.pointerType !== 'mouse') return
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  },
  onPointerLeave(event) {
    event.currentTarget.style.setProperty('--mx', '-999px')
  },
}
