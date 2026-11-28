import { CircleCheck } from 'lucide-react'
import MockWindow from './MockWindow'

const inputs = ['Company profile', 'Product: Closeflow', 'Persona: Head of Finance', 'Lead: Priya S.', 'Step: first email', 'Thread: none yet']
const checks = ['Spam check passed', 'No em or en dashes', '84 words']

export default function EmailDraftMock() {
  return (
    <MockWindow title="New draft · Fintech CFOs" label="Example AI email draft built from company, product, persona, lead and sequence step inputs, with spam checks passed">
      <p className="text-xs font-semibold text-muted">Written from</p>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {inputs.map((input) => (
          <li key={input} className="rounded-full border border-accent-line bg-accent-soft px-2.5 py-0.5 text-[11px] font-medium text-accent">
            {input}
          </li>
        ))}
      </ul>
      <div className="mt-4 rounded-lg border border-border bg-bg p-4">
        <p className="text-xs text-muted">Subject</p>
        <p className="text-sm font-semibold">Month-end close at a 200-person fintech</p>
        <div className="mt-3 space-y-2 text-[13px] leading-relaxed">
          <p>Hi Priya,</p>
          <p>Most finance teams your size still chase approvals by email in the last week of the month. Closeflow puts every sign-off in one queue, so the close finishes days earlier.</p>
          <p>Worth a 20-minute look next week?</p>
        </div>
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
        {checks.map((check) => (
          <li key={check} className="inline-flex items-center gap-1 text-xs font-medium text-ok-text">
            <CircleCheck className="size-3.5" /> {check}
          </li>
        ))}
      </ul>
    </MockWindow>
  )
}
