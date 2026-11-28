/**
 * Quiet living background for the home "control room": a fixed instrument grid, a few thin
 * signal streaks gliding along its lines (emails in transit), soft film grain and one slowly
 * drifting warm glow. CSS-only and compositor-friendly; static under reduced motion.
 * Decorative, so hidden from assistive tech.
 */
const GRID = 48

// Streaks travel along grid lines: row/column index, duration (s), delay (s), tone.
const across = [
  { line: 3, dur: 14, delay: 0, tone: 'amber' },
  { line: 7, dur: 19, delay: 6, tone: 'teal' },
  { line: 11, dur: 16, delay: 3, tone: 'amber' },
  { line: 15, dur: 22, delay: 11, tone: 'amber' },
  { line: 18, dur: 17, delay: 8, tone: 'teal' },
  { line: 5, dur: 20, delay: 14, tone: 'amber' },
]
const down = [
  { line: 5, dur: 18, delay: 2, tone: 'amber' },
  { line: 17, dur: 21, delay: 9, tone: 'amber' },
  { line: 26, dur: 16, delay: 5, tone: 'teal' },
  { line: 11, dur: 19, delay: 13, tone: 'amber' },
]

export default function Backdrop() {
  return (
    <div aria-hidden="true" className="cr-backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="cr-backdrop-glow" />
      <div className="cr-backdrop-grid absolute inset-0" />
      {across.map((s, i) => (
        <span key={`a${i}`} className={`cr-streak cr-streak-x cr-${s.tone}`} style={{ top: s.line * GRID, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }} />
      ))}
      {down.map((s, i) => (
        <span key={`d${i}`} className={`cr-streak cr-streak-y cr-${s.tone}`} style={{ left: s.line * GRID, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }} />
      ))}
      <div className="cr-grain absolute inset-0" />
    </div>
  )
}
