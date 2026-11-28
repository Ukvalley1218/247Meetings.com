import { Check, Pencil, X } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import MockWindow from './MockWindow'

const drafts = [
  {
    to: 'Priya S. · Head of Finance',
    subject: 'Month-end close at a 200-person fintech',
    snippet: 'Priya, most finance teams your size still chase approvals by email at month-end…',
    persona: 'Head of Finance',
  },
  {
    to: 'Leo K. · CFO',
    subject: 'Re: Month-end close at a 200-person fintech',
    snippet: 'Leo, a quick follow-up on my note last week. Would a 20-minute call help…',
    persona: 'CFO',
  },
  {
    to: 'Aisha M. · Controller',
    subject: 'Fewer late nights at quarter-end',
    snippet: 'Aisha, I noticed your team is hiring two accountants ahead of the audit…',
    persona: 'Controller',
  },
]

export default function ApprovalsMock() {
  return (
    <MockWindow title="Approvals · 3 waiting" label="Example approval queue with draft emails and approve, edit and reject buttons">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold">Pending drafts</p>
        <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-on-accent">Approve all (3)</span>
      </div>
      <ul className="space-y-3">
        {drafts.map((draft) => (
          <li key={draft.to} className="rounded-lg border border-border bg-bg p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-muted">To: {draft.to}</p>
              <Badge tone="accent">{draft.persona}</Badge>
            </div>
            <p className="mt-1.5 text-sm font-semibold">{draft.subject}</p>
            <p className="mt-1 truncate text-xs text-muted">{draft.snippet}</p>
            <div className="mt-3 flex gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-ok-soft px-2.5 py-1 text-xs font-semibold text-ok-text">
                <Check className="size-3.5" /> Approve
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2.5 py-1 text-xs font-semibold text-muted">
                <Pencil className="size-3.5" /> Edit
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-danger-soft px-2.5 py-1 text-xs font-semibold text-danger-text">
                <X className="size-3.5" /> Reject
              </span>
            </div>
          </li>
        ))}
      </ul>
    </MockWindow>
  )
}
