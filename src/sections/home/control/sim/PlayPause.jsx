import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/cn'

/**
 * Pause/play toggle for a simulator (WCAG 2.2.2: moving content can be paused).
 * `playText` / `pauseText` give the full button text (translations); otherwise "Play {label}" / "Pause {label}".
 */
export default function PlayPause({ paused, onToggle, label = 'simulation', playText, pauseText, className }) {
  const Icon = paused ? Play : Pause
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        'inline-flex h-8 items-center gap-1.5 rounded-full border border-border-strong bg-surface-2/60 px-3 text-xs font-semibold text-muted transition-colors hover:border-accent hover:text-fg',
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-3.5" />
      {paused ? (playText ?? `Play ${label}`) : (pauseText ?? `Pause ${label}`)}
    </button>
  )
}
