import { cn } from '@/lib/cn'
import MockWindow from './MockWindow'

const levels = [
  { level: 1, title: 'Review every email', text: 'You approve each email before it sends.' },
  { level: 2, title: 'Review first emails only', text: 'Follow-ups and replies send on their own.' },
  { level: 3, title: 'Approved templates only', text: 'Nova sends freely from signed-off templates.' },
  { level: 4, title: 'Full autopilot', text: 'Nova sends, replies and books on its own.' },
]
const selected = 2

export default function AutonomyMock() {
  return (
    <MockWindow title="Settings · Autonomy" label="Example autonomy setting with four levels; level 2, review first emails only, is selected">
      <ul className="space-y-2.5">
        {levels.map((item) => {
          const active = item.level === selected
          return (
            <li
              key={item.level}
              className={cn('flex items-start gap-3 rounded-lg border p-3', active ? 'border-accent bg-accent-soft' : 'border-border bg-bg')}
            >
              <span className={cn('mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border-2', active ? 'border-accent' : 'border-border-strong')}>
                {active && <span className="size-1.5 rounded-full bg-accent" />}
              </span>
              <div>
                <p className={cn('text-sm font-semibold', active && 'text-accent')}>
                  Level {item.level} · {item.title}
                </p>
                <p className="text-xs text-muted">{item.text}</p>
              </div>
            </li>
          )
        })}
      </ul>
      <p className="mt-3 text-xs text-muted">At every level, legal threats and call requests are handed to a person.</p>
    </MockWindow>
  )
}
