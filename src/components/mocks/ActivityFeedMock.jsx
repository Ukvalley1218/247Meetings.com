import { Ban, CalendarCheck, Inbox, PhoneCall, Repeat, Send } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import MockWindow from './MockWindow'

const tones = {
  ok: 'bg-ok-soft text-ok-text',
  accent: 'bg-accent-soft text-accent',
  warn: 'bg-warn-soft text-warn-text',
  danger: 'bg-danger-soft text-danger-text',
}

const events = [
  { time: '10:42', icon: CalendarCheck, tone: 'ok', text: 'Booked Dana R. with Sam (AE) for Tue 10:00, Meet link sent' },
  { time: '10:39', icon: Send, tone: 'accent', text: 'Proposed three slots to Dana R.' },
  { time: '10:37', icon: Inbox, tone: 'ok', text: 'Classified a reply from Dana R. as Interested' },
  { time: '10:12', icon: PhoneCall, tone: 'warn', text: 'Handed James W. to a rep: he asked for a call' },
  { time: '09:58', icon: Repeat, tone: 'accent', text: 'Sent follow-up 2 of 3 to 42 leads in "Fintech CFOs"' },
  { time: '09:41', icon: Ban, tone: 'danger', text: 'Suppressed Nina P. after an opt-out reply' },
]

export default function ActivityFeedMock() {
  return (
    <MockWindow
      title="Agent activity · today"
      label="Example agent activity feed listing each action Nova took: bookings, slot proposals, reply classifications, handoffs, follow-ups and suppressions"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok opacity-60" />
            <span className="relative inline-flex size-2.5 rounded-full bg-ok" />
          </span>
          Autopilot on
        </span>
        <Badge tone="accent">Autonomy level 2</Badge>
      </div>
      <ul className="divide-y divide-border rounded-lg border border-border bg-bg">
        {events.map((event) => {
          const Icon = event.icon
          return (
            <li key={event.time} className="flex items-start gap-3 p-3">
              <span className={`grid size-7 shrink-0 place-items-center rounded-full ${tones[event.tone]}`}>
                <Icon className="size-3.5" />
              </span>
              <p className="min-w-0 flex-1 text-xs leading-snug sm:text-sm">{event.text}</p>
              <span className="shrink-0 font-mono text-[11px] text-faint">{event.time}</span>
            </li>
          )
        })}
      </ul>
    </MockWindow>
  )
}
