import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { heroFlow } from '@/content/home'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'

const STEP_MS = 1500
const HOLD_MS = 3200

const toneClasses = {
  accent: 'bg-accent-soft text-accent border-accent-line',
  ok: 'bg-ok-soft text-ok-text border-transparent',
}

function TypingDots() {
  return (
    <span className="ml-1.5 inline-flex gap-0.5" aria-hidden="true">
      {[0, 150, 300].map((d) => (
        <span key={d} className="typing-dot size-1 rounded-full bg-accent" style={{ animationDelay: `${d}ms` }} />
      ))}
    </span>
  )
}

/**
 * Looping "email → reply → slots → booked" demo.
 * `active` is the step in progress; steps before it are done. After the last
 * step it holds on "booked", then replays. Reduced motion shows the finished state.
 */
export default function HeroFlow() {
  const reduced = useReducedMotion()
  const total = heroFlow.length
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (reduced) return
    const timer = setTimeout(() => setStep((s) => (s >= total ? 0 : s + 1)), step >= total ? HOLD_MS : STEP_MS)
    return () => clearTimeout(timer)
  }, [step, reduced, total])

  const active = reduced ? total : step
  const finished = active >= total
  const fill = Math.min(active, total - 1) / (total - 1)

  return (
    <figure
      aria-label="Example: Nova sends a first email, reads an interested reply, proposes three time slots and books the meeting"
      className="relative rounded-[16px] border border-border bg-surface/90 p-5 shadow-pop backdrop-blur sm:p-6"
    >
      <div aria-hidden="true">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="relative grid size-8 place-items-center rounded-full bg-accent text-xs font-bold text-on-accent">
              N
              <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-surface bg-ok" />
            </span>
            <div>
              <p className="text-sm font-semibold leading-tight">Nova</p>
              <p className="text-xs text-muted">Live activity</p>
            </div>
          </div>
          <Badge>Example</Badge>
        </div>

        <ol className="relative space-y-3">
          {/* Track + animated fill */}
          <span className="absolute bottom-7 left-[25px] top-7 w-0.5 rounded-full bg-border" />
          <span
            className="absolute left-[25px] top-7 w-0.5 origin-top rounded-full bg-gradient-to-b from-accent to-ok transition-[height] duration-700 ease-out"
            style={{ height: `calc((100% - 3.5rem) * ${fill})` }}
          />
          {heroFlow.map((item, i) => {
            const Icon = item.icon
            const done = i < active
            const current = i === active
            const isLast = i === total - 1
            return (
              <li
                key={item.title}
                className={cn(
                  'relative flex items-start gap-3 rounded-[10px] border bg-bg p-3 transition-all duration-500',
                  current && 'border-accent-line shadow-[0_0_0_4px_var(--accent-soft)]',
                  done && 'border-border',
                  !done && !current && 'translate-y-1 border-border opacity-40',
                )}
              >
                <span
                  className={cn(
                    'relative grid size-[28px] shrink-0 place-items-center rounded-full border transition-colors duration-500',
                    done || current ? toneClasses[item.tone] : 'border-border bg-surface-2 text-faint',
                    finished && isLast && 'pulse-ok',
                  )}
                >
                  {done && !isLast ? <Check className="size-3.5" /> : <Icon className="size-3.5" />}
                </span>
                <div className="min-w-0">
                  <p className="flex items-center text-sm font-semibold">
                    {item.title}
                    {current && <TypingDots />}
                  </p>
                  <p className="mt-0.5 text-[13px] leading-snug text-muted">{item.detail}</p>
                </div>
              </li>
            )
          })}
        </ol>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4 text-xs">
          <span className={cn('font-medium transition-colors', finished ? 'text-ok-text' : 'text-muted')}>
            {finished ? 'Meeting booked. No manual follow-up.' : `Nova is working · step ${active + 1} of ${total}`}
          </span>
          <span className="flex gap-1">
            {heroFlow.map((item, i) => (
              <span
                key={item.title}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-500',
                  i < active || finished ? 'w-4 bg-accent' : i === active ? 'w-4 bg-accent-line' : 'w-1.5 bg-border-strong',
                )}
              />
            ))}
          </span>
        </div>
      </div>
    </figure>
  )
}
