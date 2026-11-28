import Badge from '@/components/ui/Badge'
import { cn } from '@/lib/cn'
import MockWindow from './MockWindow'

const steps = [
  { day: 'Day 0', label: 'First email', line: 'Month-end close at a 200-person fintech', status: 'Sent', tone: 'ok' },
  { day: 'Day 3', label: 'Follow-up 1', line: 'Re: Month-end close at a 200-person fintech', status: 'Sent', tone: 'ok' },
  { day: 'Day 5', label: 'Reply from Dana R.', line: '"Looks relevant. Could we talk next week?"', status: 'Interested', tone: 'accent', reply: true },
  { day: 'Day 7', label: 'Follow-up 2', line: 'Re: Month-end close at a 200-person fintech', status: 'Stopped', tone: 'neutral', stopped: true },
  { day: 'Day 12', label: 'Final follow-up', line: 'Re: Month-end close at a 200-person fintech', status: 'Stopped', tone: 'neutral', stopped: true },
]

export default function SequenceMock() {
  return (
    <MockWindow
      title="Sequence · Fintech CFOs"
      label="Example sequence: two emails sent, the lead replied on day 5, and the remaining follow-ups stopped automatically"
    >
      <ol className="relative space-y-2.5">
        <span className="absolute bottom-4 left-[38px] top-4 w-px bg-border" />
        {steps.map((step) => (
          <li
            key={step.day}
            className={cn(
              'relative flex items-center gap-3 rounded-lg border bg-bg p-3',
              step.reply ? 'border-accent-line' : 'border-border',
              step.stopped && 'opacity-50',
            )}
          >
            <span className="w-14 shrink-0 text-center text-[11px] font-semibold text-muted">{step.day}</span>
            <div className="min-w-0 flex-1">
              <p className={cn('text-sm font-semibold', step.stopped && 'line-through')}>{step.label}</p>
              <p className="truncate text-xs text-muted">{step.line}</p>
            </div>
            <Badge tone={step.tone}>{step.status}</Badge>
          </li>
        ))}
      </ol>
      <p className="mt-3 rounded-lg bg-accent-soft px-3 py-2 text-xs font-medium text-accent">
        Sequence stopped on reply. Nova is answering Dana with three meeting slots.
      </p>
    </MockWindow>
  )
}
