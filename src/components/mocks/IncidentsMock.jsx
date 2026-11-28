import Badge from '@/components/ui/Badge'
import MockWindow from './MockWindow'

const timeline = [
  { time: '09:12', text: 'Bounce rate reached 3.4% on leo@yourcompany.com' },
  { time: '09:12', text: 'Mailbox paused automatically' },
  { time: '09:13', text: 'Incident opened and team notified' },
  { time: '09:40', text: 'Acknowledged by Riya' },
  { time: '11:02', text: 'Resolved: bad list segment removed, mailbox resumed' },
]

export default function IncidentsMock() {
  return (
    <MockWindow title="Incidents" label="Example incident: a bounce spike paused a mailbox automatically, then the incident was acknowledged and resolved, shown as a timeline">
      <div className="rounded-lg border border-warn bg-warn-soft p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold">Bounce rate above limit</p>
          <Badge tone="ok">Resolved</Badge>
        </div>
        <p className="mt-1 text-xs text-muted">Limit 3% · peaked at 3.4% · 1 mailbox affected</p>
      </div>
      <ol className="relative mt-4 space-y-3 pl-5">
        <span className="absolute bottom-1 left-[5px] top-1 w-px bg-border-strong" />
        {timeline.map((item, i) => (
          <li key={i} className="relative">
            <span className={`absolute -left-5 top-1 size-2.5 rounded-full ${i === timeline.length - 1 ? 'bg-ok' : 'bg-accent'}`} />
            <p className="text-xs">
              <span className="mr-2 font-mono text-faint">{item.time}</span>
              {item.text}
            </p>
          </li>
        ))}
      </ol>
    </MockWindow>
  )
}
