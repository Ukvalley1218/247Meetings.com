import { CircleCheck } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import MockWindow from './MockWindow'

const entries = [
  { value: 'nina.p@example.com', reason: 'Opt-out reply', tone: 'danger' },
  { value: '*@competitor-example.com', reason: 'Domain block', tone: 'accent' },
  { value: 'mark.d@example.org', reason: 'Unsubscribe link', tone: 'neutral' },
  { value: 'old.inbox@example.net', reason: 'Hard bounce', tone: 'warn' },
]
const footer = ['List-Unsubscribe header on every email', 'Unsubscribe link in the footer', 'Company postal address in the footer']

export default function SuppressionMock() {
  return (
    <MockWindow title="Suppression list" label="Example suppression list with an opted-out email, a blocked domain, an unsubscribe and a hard bounce, plus compliance checks for every email">
      <ul className="divide-y divide-border rounded-lg border border-border bg-bg">
        {entries.map((entry) => (
          <li key={entry.value} className="flex items-center justify-between gap-2 px-3 py-2.5">
            <span className="min-w-0 truncate font-mono text-xs">{entry.value}</span>
            <Badge tone={entry.tone}>{entry.reason}</Badge>
          </li>
        ))}
      </ul>
      <ul className="mt-4 space-y-1.5">
        {footer.map((item) => (
          <li key={item} className="flex items-center gap-2 text-xs font-medium text-ok-text">
            <CircleCheck className="size-3.5 shrink-0" /> {item}
          </li>
        ))}
      </ul>
    </MockWindow>
  )
}
