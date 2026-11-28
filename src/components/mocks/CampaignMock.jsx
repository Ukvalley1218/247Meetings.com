import { Check, Rocket } from 'lucide-react'
import { cn } from '@/lib/cn'
import MockWindow from './MockWindow'

const steps = ['Goal & targeting', 'Sequence', 'Tracking', 'Review & launch']
const summary = [
  ['Persona', 'Head of Finance · 2,140 leads'],
  ['Sequence', '3 steps over 12 days'],
  ['Mailboxes', '3, within ramp-up caps'],
  ['Autonomy', 'Level 2 · review first emails'],
  ['Tracking', 'Clicks on · opens off'],
]

export default function CampaignMock() {
  return (
    <MockWindow title="New campaign · Fintech CFOs" label="Example campaign builder on the last of four steps, showing a review summary and a launch button">
      <ol className="grid grid-cols-4 gap-1.5">
        {steps.map((step, i) => (
          <li key={step} className="text-center">
            <span className={cn('mx-auto grid size-6 place-items-center rounded-full text-[11px] font-bold', i < 3 ? 'bg-accent text-on-accent' : 'border-2 border-accent text-accent')}>
              {i < 3 ? <Check className="size-3.5" /> : 4}
            </span>
            <span className="mt-1 block text-[10px] leading-tight text-muted">{step}</span>
          </li>
        ))}
      </ol>
      <dl className="mt-4 divide-y divide-border rounded-lg border border-border bg-bg">
        {summary.map(([term, value]) => (
          <div key={term} className="flex justify-between gap-3 px-3 py-2 text-xs">
            <dt className="text-muted">{term}</dt>
            <dd className="text-right font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <span className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-accent py-2 text-sm font-semibold text-on-accent">
        <Rocket className="size-4" /> Launch campaign
      </span>
    </MockWindow>
  )
}
