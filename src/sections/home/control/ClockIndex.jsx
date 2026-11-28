import { useEffect, useState } from 'react'

const pad = (n) => String(n).padStart(2, '0')

/**
 * A small 24-hour dial fixed to the right edge on large screens. Its hand turns with scroll
 * progress, and the readout shows the "time of day" for the reader's place in the page
 * (top = 00:00, bottom = 24:00). Decorative, so it is hidden from assistive tech.
 */
export default function ClockIndex() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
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
  }, [])

  const minutes = Math.round(progress * 24 * 60)
  const time = `${pad(Math.floor(minutes / 60) % 25)}:${pad(minutes % 60)}`

  return (
    <div aria-hidden="true" className="glass pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-2xl px-2.5 py-3 xl:flex">
      <svg viewBox="0 0 60 60" className="size-12">
        <circle cx="30" cy="30" r="26" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" />
        <circle
          cx="30"
          cy="30"
          r="26"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={2 * Math.PI * 26}
          strokeDashoffset={2 * Math.PI * 26 * (1 - progress)}
          transform="rotate(-90 30 30)"
        />
        {[0, 6, 12, 18].map((h) => (
          <line key={h} x1="30" y1="7" x2="30" y2="10" stroke="var(--faint)" strokeWidth="1.5" transform={`rotate(${h * 15} 30 30)`} />
        ))}
        <line x1="30" y1="30" x2="30" y2="12" stroke="var(--fg, var(--text))" strokeWidth="2" strokeLinecap="round" transform={`rotate(${progress * 360} 30 30)`} />
        <circle cx="30" cy="30" r="2.5" fill="var(--accent)" />
      </svg>
      <span className="font-display text-xs font-bold tabular-nums text-fg">{time}</span>
    </div>
  )
}
