import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { INTRO_DONE_EVENT } from '@/lib/intro'
import { useI18n } from '@/hooks/useI18n'
import { useHomeText } from '@/content/i18n/home'

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect
const SEEN_KEY = 'intro-seen'

/** Emails fired from the dial during the intro: angle (deg), delay (s), colour. */
const emails = Array.from({ length: 14 }, (_, i) => ({
  a: (i * 360) / 14 + (i % 2 ? 9 : -6),
  d: 0.35 + i * 0.16,
  c: i % 5 === 3 ? 'var(--stage-reply)' : 'var(--stage-email)',
}))

/**
 * Cinematic opening for the home page: a 24-hour dial sweeps 00:00 → 24:00 while emails fire
 * outwards, ending on "Meeting booked". Pure CSS, so it plays and fades out by itself even before
 * (or without) JavaScript. Shown once per session; Skip button and Esc end it early; hidden under
 * reduced motion. An inline script in index.html hides it on reloads within the same session.
 */
export default function IntroFilm() {
  const { t } = useI18n()
  const { intro: text } = useHomeText()
  const [done, setDone] = useState(false)

  useIsomorphicLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(SEEN_KEY)) setDone(true)
      else sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      // Storage blocked: the intro simply plays.
    }
  }, [])

  const skip = useCallback(() => {
    setDone(true)
    window.dispatchEvent(new Event(INTRO_DONE_EVENT))
  }, [])

  useEffect(() => {
    if (done) return
    const onKey = (event) => event.key === 'Escape' && skip()
    const timer = setTimeout(skip, 4000) // remove from the page once the CSS fade has finished
    // Tell the globe and scroll story they can load (as the fade-out starts).
    const signal = setTimeout(() => window.dispatchEvent(new Event(INTRO_DONE_EVENT)), 3300)
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(timer)
      clearTimeout(signal)
      window.removeEventListener('keydown', onKey)
    }
  }, [done, skip])

  if (done) return null

  return (
    <div role="region" aria-label={text.ariaLabel} className="intro-overlay cr-grid fixed inset-0 z-[60] grid place-items-center overflow-hidden bg-bg">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_45%_at_50%_50%,var(--sky-1),transparent_70%)]" />

      <button
        type="button"
        onClick={skip}
        className="absolute right-4 top-4 z-10 rounded-full border border-border-strong bg-surface/80 px-4 py-2 text-sm font-semibold text-fg transition-colors hover:border-accent sm:right-6 sm:top-6"
      >
        {t('intro.skip', 'Skip intro · Esc')}
      </button>

      <p aria-hidden="true" className="absolute left-5 top-6 text-sm font-semibold text-muted sm:left-8">
        {t('intro.onShift', '247Meetings · Nova is on shift')}
      </p>

      <div aria-hidden="true" className="intro-clock relative grid place-items-center">
        {/* Emails fired outwards as the hours pass */}
        {emails.map((e, i) => (
          <span
            key={i}
            className="intro-email absolute left-1/2 top-1/2 -mt-px h-[3px] w-7 origin-left rounded-full"
            style={{ '--a': `${e.a}deg`, animationDelay: `${e.d}s`, backgroundColor: e.c, boxShadow: `0 0 12px ${e.c}` }}
          />
        ))}

        <svg viewBox="0 0 200 200" className="size-[min(70vmin,22rem)]">
          <circle cx="100" cy="100" r="92" fill="none" stroke="var(--border-strong)" strokeWidth="1" />
          {Array.from({ length: 24 }, (_, h) => (
            <line
              key={h}
              x1="100"
              y1={h % 6 === 0 ? 14 : 18}
              x2="100"
              y2="24"
              stroke={h % 6 === 0 ? 'var(--accent)' : 'var(--faint)'}
              strokeWidth={h % 6 === 0 ? 2 : 1}
              strokeLinecap="round"
              transform={`rotate(${h * 15} 100 100)`}
            />
          ))}
          <circle cx="100" cy="100" r="5" fill="var(--accent)" />
        </svg>

        {/* The hand is an HTML element (not SVG) so its rotation runs on the compositor. */}
        <div className="intro-hand absolute inset-0 m-auto size-[min(70vmin,22rem)]">
          <span className="absolute left-1/2 top-[11%] h-[39%] w-[3px] -translate-x-1/2 rounded-full bg-accent" />
          <span className="absolute left-1/2 top-[9%] size-[4%] -translate-x-1/2 rounded-full bg-accent shadow-[0_0_14px_var(--accent)]" />
        </div>

        <div className="absolute inset-0 grid place-items-center">
          <span className="intro-time mt-24 font-display text-4xl font-extrabold tracking-[-0.04em] tabular-nums sm:text-5xl" />
        </div>
      </div>

      <div aria-hidden="true" className="absolute bottom-[12vh] left-0 right-0 text-center">
        <p className="font-display text-xl font-bold tracking-[-0.03em] text-muted sm:text-2xl">{t('intro.tagline', 'Every lead, in their own time zone.')}</p>
        <p className="intro-booked mt-3 font-display text-3xl font-extrabold tracking-[-0.04em] text-[var(--stage-meet)] sm:text-4xl">{t('intro.booked', 'Meeting booked.')}</p>
      </div>
    </div>
  )
}
