import { Check } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { cn } from '@/lib/cn'
import MockWindow from './MockWindow'

const steps = ['Upload', 'Map columns', 'Verify']
const mapping = [
  { from: 'First Name', to: 'first_name', confidence: 99 },
  { from: 'Work Email', to: 'email', confidence: 98 },
  { from: 'Company', to: 'company', confidence: 95 },
  { from: 'Position', to: 'job_title', confidence: 72 },
]
const funnel = [
  { label: 'Rows uploaded', value: 2400 },
  { label: 'Valid format', value: 2312 },
  { label: 'Verified deliverable', value: 2180 },
  { label: 'Not suppressed', value: 2140 },
]

export default function ImportMock() {
  return (
    <MockWindow title="Import leads · fintech-cfos.csv" label="Example lead import: columns mapped with confidence scores, then a verification funnel from 2,400 rows to 2,140 ready leads">
      <ol className="mb-4 flex items-center gap-2 text-xs font-semibold">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <span className={cn('grid size-5 place-items-center rounded-full', i < 2 ? 'bg-accent text-on-accent' : 'border border-accent text-accent')}>
              {i < 2 ? <Check className="size-3" /> : 3}
            </span>
            {step}
            {i < steps.length - 1 && <span className="h-px w-4 bg-border-strong sm:w-8" />}
          </li>
        ))}
      </ol>
      <ul className="divide-y divide-border rounded-lg border border-border bg-bg text-xs">
        {mapping.map((row) => (
          <li key={row.from} className="flex items-center justify-between gap-2 px-3 py-2">
            <span className="min-w-0 truncate">
              {row.from} <span className="text-faint">→</span> <span className="font-mono text-accent">{row.to}</span>
            </span>
            <Badge tone={row.confidence > 90 ? 'ok' : 'warn'}>{row.confidence}%</Badge>
          </li>
        ))}
      </ul>
      <div className="mt-4 space-y-2">
        {funnel.map((step) => (
          <div key={step.label}>
            <div className="flex justify-between text-xs">
              <span className="text-muted">{step.label}</span>
              <span className="font-semibold">{step.value.toLocaleString('en-US')}</span>
            </div>
            <div className="mt-1 h-1.5 rounded-full bg-surface-3">
              <div className="h-full rounded-full bg-accent" style={{ width: `${(step.value / 2400) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </MockWindow>
  )
}
