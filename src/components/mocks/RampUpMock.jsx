import Badge from '@/components/ui/Badge'
import MockWindow from './MockWindow'

const caps = [10, 12, 15, 18, 22, 26, 30, 34, 38, 42, 46, 50]
const mailboxes = [
  { address: 'sam@yourcompany.com', status: 'Ramping · day 9 of 30', tone: 'accent' },
  { address: 'riya@yourcompany.com', status: 'Healthy', tone: 'ok' },
  { address: 'leo@yourcompany.com', status: 'Paused · bounce spike', tone: 'warn' },
]

export default function RampUpMock() {
  return (
    <MockWindow title="Mailboxes · ramp-up" label="Example ramp-up curve raising the daily sending cap over time, and three mailboxes in ramping, healthy and paused states">
      <div className="rounded-lg border border-border bg-bg p-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-muted">Daily cap per mailbox</span>
          <span className="text-faint">Standard curve</span>
        </div>
        <div className="mt-3 flex h-24 items-end gap-1.5">
          {caps.map((cap, i) => (
            <div
              key={i}
              className={i < 4 ? 'flex-1 rounded-t bg-accent' : 'flex-1 rounded-t bg-accent-line'}
              style={{ height: `${(cap / 50) * 100}%` }}
            />
          ))}
        </div>
        <div className="mt-1 flex justify-between text-[10px] text-faint">
          <span>Week 1</span>
          <span>Week 6</span>
        </div>
      </div>
      <ul className="mt-3 space-y-2">
        {mailboxes.map((box) => (
          <li key={box.address} className="flex items-center justify-between gap-2 rounded-lg border border-border bg-bg px-3 py-2">
            <span className="min-w-0 truncate text-xs font-medium">{box.address}</span>
            <Badge tone={box.tone}>{box.status}</Badge>
          </li>
        ))}
      </ul>
    </MockWindow>
  )
}
