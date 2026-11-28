import Badge from '@/components/ui/Badge'
import MockWindow from './MockWindow'

const items = [
  { name: 'James W.', reason: 'Call me', tone: 'accent', text: '"Can you just call me tomorrow morning?"', state: 'Waiting' },
  { name: 'Mark R.', reason: 'Legal threat', tone: 'danger', text: '"Contact me again and I will report this."', state: 'Thread paused' },
  { name: 'Elena V.', reason: 'Pricing', tone: 'warn', text: '"We would need 40% off to consider it."', state: 'Outside playbook' },
]

export default function HandoffMock() {
  return (
    <MockWindow title="Handoffs · 3 open" label="Example handoff queue with a call request, a legal threat and a pricing question outside the playbook, each with take and close actions">
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.name} className="rounded-lg border border-border bg-bg p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold">{item.name}</p>
              <Badge tone={item.tone}>{item.reason}</Badge>
            </div>
            <p className="mt-1 truncate text-xs text-muted">{item.text}</p>
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <span className="text-[11px] text-faint">{item.state}</span>
              <span className="flex gap-1.5">
                <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-on-accent">Take</span>
                <span className="rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold text-muted">Close</span>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </MockWindow>
  )
}
