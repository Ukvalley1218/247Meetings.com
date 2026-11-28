/**
 * The home intro film announces when it has finished, so heavy work (three.js globe, GSAP)
 * can wait and the intro animation stays smooth. Runs `cb` immediately when no intro is playing.
 * Returns a cancel function.
 */
export const INTRO_DONE_EVENT = 'intro:done'

export function whenIntroDone(cb) {
  const playing = document.querySelector('.intro-overlay') && !document.documentElement.classList.contains('intro-seen')
  if (!playing) {
    cb()
    return () => {}
  }
  let fired = false
  const run = () => {
    if (fired) return
    fired = true
    window.removeEventListener(INTRO_DONE_EVENT, run)
    clearTimeout(fallback)
    cb()
  }
  window.addEventListener(INTRO_DONE_EVENT, run)
  const fallback = setTimeout(run, 4500)
  return () => {
    fired = true
    window.removeEventListener(INTRO_DONE_EVENT, run)
    clearTimeout(fallback)
  }
}
