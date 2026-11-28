import Badge from '@/components/ui/Badge'
import { useInView } from '@/hooks/useInView'

const dnsChecks = [
  { name: 'SPF', status: 'Pass', tone: 'ok' },
  { name: 'DKIM', status: 'Pass', tone: 'ok' },
  { name: 'DMARC', status: 'Policy is "none"', tone: 'warn' },
  { name: 'Blacklists', status: 'Clear', tone: 'ok' },
]

const rates = [
  { label: 'Bounce rate', value: 1.2, limit: 3, unit: '%' },
  { label: 'Complaint rate', value: 0.02, limit: 0.1, unit: '%' },
]

export default function DomainHealthMock() {
  const [ref, inView] = useInView()
  return (
    <figure
      role="img"
      aria-label="Example domain health panel: SPF and DKIM pass, DMARC warning, bounce and complaint rates below the auto-brake limits"
      className="rounded-[16px] border border-border bg-surface p-5 shadow-pop sm:p-6"
    >
      <div aria-hidden="true">
        <div className="flex items-center justify-between gap-3">
          <p className="font-semibold">Domain health · yourcompany.com</p>
          <Badge>Example</Badge>
        </div>
        <ul className="mt-5 divide-y divide-border rounded-lg border border-border bg-bg">
          {dnsChecks.map((check) => (
            <li key={check.name} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
              <span className="font-medium">{check.name}</span>
              <Badge tone={check.tone}>{check.status}</Badge>
            </li>
          ))}
        </ul>
        <div ref={ref} className="mt-5 grid gap-4 sm:grid-cols-2">
          {rates.map((rate) => (
            <div key={rate.label} className="rounded-lg border border-border bg-bg p-4">
              <p className="text-xs text-muted">{rate.label}</p>
              <p className="mt-1 text-xl font-bold">
                {rate.value}
                {rate.unit}
              </p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-3">
                <div
                  className="h-full origin-left rounded-full bg-ok transition-transform duration-1000 ease-out"
                  style={{
                    width: `${(rate.value / rate.limit) * 100}%`,
                    transform: `scaleX(${inView ? 1 : 0})`,
                  }}
                />
              </div>
              <p className="mt-2 text-xs text-muted">
                Auto-brake at {rate.limit}
                {rate.unit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </figure>
  )
}
