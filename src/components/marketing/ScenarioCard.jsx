import { Bot, Flag, ListChecks, UserRound } from 'lucide-react'
import Badge from '@/components/ui/Badge'

const rows = [
  { key: 'who', label: 'Who', icon: UserRound },
  { key: 'start', label: 'Starting point', icon: ListChecks },
  { key: 'goal', label: 'Goal', icon: Flag },
  { key: 'nova', label: 'Nova handles', icon: Bot },
]

/** Scenario summary used as the hero visual on use-case pages. `scenario`: { who, start, goal, nova } */
export default function ScenarioCard({ scenario }) {
  return (
    <figure className="relative rounded-[20px] border border-border bg-surface/90 p-6 shadow-pop backdrop-blur sm:p-8">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-accent">The scenario</p>
        <Badge>Example</Badge>
      </div>
      <dl className="mt-6 space-y-5">
        {rows.map(({ key, label, icon: Icon }) => (
          <div key={key} className="flex gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-[10px] border border-accent-line bg-accent-soft text-accent">
              <Icon aria-hidden="true" className="size-4" />
            </span>
            <div>
              <dt className="text-xs font-semibold text-muted">{label}</dt>
              <dd className="mt-0.5 font-medium leading-snug">{scenario[key]}</dd>
            </div>
          </div>
        ))}
      </dl>
    </figure>
  )
}
