import Badge from '@/components/ui/Badge'
import MockWindow from './MockWindow'

const replies = [
  { from: 'Dana R.', text: 'Looks relevant. Could we talk next week?', type: 'Interested', tone: 'ok', action: '3 slots proposed' },
  { from: 'Marcus T.', text: 'Not this quarter, maybe in the spring.', type: 'Not now', tone: 'warn', action: 'Snoozed 90 days' },
  { from: 'Sofia L.', text: 'I am out of office until the 14th.', type: 'Out of office', tone: 'neutral', action: 'Resume on the 15th' },
  { from: 'James W.', text: 'Can you just call me tomorrow morning?', type: 'Call me', tone: 'accent', action: 'Handed off to a rep' },
  { from: 'Nina P.', text: 'Please remove me from your list.', type: 'Opt-out', tone: 'danger', action: 'Suppressed' },
]

export default function RepliesMock() {
  return (
    <MockWindow title="Replies · today" label="Example reply inbox where each reply is classified and given an action">
      <ul className="divide-y divide-border rounded-lg border border-border bg-bg">
        {replies.map((reply) => (
          <li key={reply.from} className="grid gap-2 p-3 sm:grid-cols-[1fr_auto] sm:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold">{reply.from}</p>
                <Badge tone={reply.tone}>{reply.type}</Badge>
              </div>
              <p className="mt-1 truncate text-xs text-muted">"{reply.text}"</p>
            </div>
            <p className="text-xs font-medium text-muted sm:text-right">→ {reply.action}</p>
          </li>
        ))}
      </ul>
    </MockWindow>
  )
}
