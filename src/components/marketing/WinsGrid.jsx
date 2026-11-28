import { Trophy } from 'lucide-react'
import { cn } from '@/lib/cn'
import Reveal from './Reveal'

/** Honest "where they win / where we win" columns. `them` / `us`: { title, points } */
export default function WinsGrid({ them, us }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 md:gap-8">
      {[them, us].map((side, i) => (
        <Reveal
          key={side.title}
          variant={i === 0 ? 'left' : 'right'}
          className={cn(
            'rounded-card border bg-surface p-6 sm:p-8',
            i === 1 ? 'border-accent shadow-[0_0_0_4px_var(--accent-soft)]' : 'border-border',
          )}
        >
          <div className="flex items-center gap-3">
            <span className={cn('grid size-10 place-items-center rounded-full', i === 1 ? 'bg-accent text-on-accent' : 'bg-surface-2 text-muted')}>
              <Trophy aria-hidden="true" className="size-5" />
            </span>
            <h3 className="text-xl font-bold">{side.title}</h3>
          </div>
          <ul className="mt-6 space-y-4">
            {side.points.map((point) => (
              <li key={point.title}>
                <p className="font-semibold">{point.title}</p>
                <p className="mt-1 leading-relaxed text-muted">{point.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  )
}
