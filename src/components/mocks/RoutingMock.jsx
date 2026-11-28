import Badge from '@/components/ui/Badge'
import MockWindow from './MockWindow'

const modes = ['Round robin', 'Sequential', 'Weighted', 'Soonest', 'By owner']
const reps = [
  { name: 'Sam', role: 'AE', weight: 50, booked: 12, cap: 15 },
  { name: 'Riya', role: 'AE', weight: 30, booked: 9, cap: 10 },
  { name: 'Leo', role: 'Founder', weight: 20, booked: 4, cap: 8 },
]

export default function RoutingMock() {
  return (
    <MockWindow title="Routing · Fintech CFOs" label="Example routing settings: weighted mode across three reps with weekly meeting caps">
      <div className="flex flex-wrap gap-1.5">
        {modes.map((mode) => (
          <span
            key={mode}
            className={
              mode === 'Weighted'
                ? 'rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-on-accent'
                : 'rounded-full border border-border px-2.5 py-1 text-xs text-muted'
            }
          >
            {mode}
          </span>
        ))}
      </div>
      <ul className="mt-4 space-y-3">
        {reps.map((rep) => (
          <li key={rep.name} className="rounded-lg border border-border bg-bg p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold">
                {rep.name} <span className="font-normal text-muted">· {rep.role}</span>
              </p>
              <Badge tone="accent">Weight {rep.weight}%</Badge>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <div className="h-1.5 flex-1 rounded-full bg-surface-3">
                <div className="h-full rounded-full bg-accent" style={{ width: `${(rep.booked / rep.cap) * 100}%` }} />
              </div>
              <span className="text-xs text-muted">
                {rep.booked}/{rep.cap} this week
              </span>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-3 rounded-lg bg-accent-soft px-3 py-2 text-xs font-medium text-accent">Next meeting goes to Sam</p>
    </MockWindow>
  )
}
