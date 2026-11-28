import { Sparkles } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import MockWindow from './MockWindow'

const fields = [
  ['Industry', 'Fintech, 50–500 employees'],
  ['Pains', 'Slow month-end close, audit prep, manual approvals'],
  ['Tone', 'Direct, numbers first, no hype'],
  ['Avoid', 'Claims about compliance outcomes'],
]

export default function PersonaMock() {
  return (
    <MockWindow title="Personas · Head of Finance" label="Example persona with industry, pains, tone and topics to avoid, plus an AI-suggested related persona">
      <div className="rounded-lg border border-border bg-bg p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="font-semibold">Head of Finance</p>
          <Badge tone="ok">Active in 2 campaigns</Badge>
        </div>
        <dl className="mt-3 space-y-2 text-xs">
          {fields.map(([term, value]) => (
            <div key={term} className="grid grid-cols-[70px_1fr] gap-2">
              <dt className="text-muted">{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-3 flex items-start gap-3 rounded-lg border border-accent-line bg-accent-soft p-3">
        <Sparkles className="mt-0.5 size-4 shrink-0 text-accent" />
        <div className="text-xs">
          <p className="font-semibold text-accent">Suggested persona: Financial Controller</p>
          <p className="mt-0.5 text-muted">Same pains, closer to the day-to-day close. Add it?</p>
        </div>
      </div>
    </MockWindow>
  )
}
