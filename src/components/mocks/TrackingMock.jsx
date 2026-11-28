import Badge from '@/components/ui/Badge'
import { cn } from '@/lib/cn'
import MockWindow from './MockWindow'

const toggles = [
  { label: 'Open tracking (pixel)', on: true },
  { label: 'Click tracking (link redirect)', on: true },
  { label: 'Unsubscribe link (always on)', on: true },
]
const stats = [
  { label: 'Opens', value: '38%' },
  { label: 'Clicks', value: '4.1%' },
  { label: 'Unsubscribes', value: '0.3%' },
]

function Toggle({ on }) {
  return (
    <span className={cn('relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors', on ? 'bg-accent' : 'bg-surface-3')}>
      <span className={cn('absolute top-0.5 size-4 rounded-full bg-white shadow transition-all', on ? 'left-[18px]' : 'left-0.5')} />
    </span>
  )
}

export default function TrackingMock() {
  return (
    <MockWindow title="Campaign · Tracking" label="Example tracking settings: a custom tracking domain verified by CNAME, open and click tracking toggles, and campaign open, click and unsubscribe rates">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-bg px-3 py-2.5">
        <span className="font-mono text-xs">track.yourcompany.com</span>
        <Badge tone="ok">CNAME verified</Badge>
      </div>
      <ul className="mt-3 space-y-2">
        {toggles.map((toggle) => (
          <li key={toggle.label} className="flex items-center justify-between gap-3 rounded-lg border border-border bg-bg px-3 py-2.5 text-xs">
            {toggle.label}
            <Toggle on={toggle.on} />
          </li>
        ))}
      </ul>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-lg border border-border bg-bg p-2.5 text-center">
            <p className="text-lg font-bold">{stat.value}</p>
            <p className="text-[11px] text-muted">{stat.label}</p>
          </div>
        ))}
      </div>
    </MockWindow>
  )
}
