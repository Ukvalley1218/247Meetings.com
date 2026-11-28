import ConnectionLine from '@/components/marketing/ConnectionLine'
import Container from '@/components/layout/Container'
import SectionHeading from '@/components/marketing/SectionHeading'
import SmartLink from '@/components/ui/SmartLink'
import { cn } from '@/lib/cn'

/** Node positions on a 1000×560 canvas around the hub (500, 280). */
const POS = [
  { x: 150, y: 110 },
  { x: 120, y: 280 },
  { x: 150, y: 450 },
  { x: 850, y: 110 },
  { x: 880, y: 280 },
  { x: 850, y: 450 },
  { x: 500, y: 520 },
]
const HUB = { x: 500, y: 260 }

/** Gentle curve from a tool to the hub. */
const curve = (p) => {
  const mx = (p.x + HUB.x) / 2
  return `M${p.x},${p.y} C${mx},${p.y} ${mx},${HUB.y} ${HUB.x},${HUB.y}`
}

/**
 * Integrations hub: 247Meetings in the centre, every integration around it, each linking to its
 * page. Lines tell the truth about status (see ConnectionLine). Phones get a simple list.
 */
export default function ConnectionMap({ labels, integrations, statuses }) {
  return (
    <section aria-labelledby="map-title" className="py-12 lg:py-16">
      <Container>
        <SectionHeading eyebrow={labels.connectionEyebrow} title={<span id="map-title">{labels.connectionTitle}</span>} description={labels.connectionDescription} />

        {/* Map (md and up) */}
        <div className="glass relative mx-auto mt-10 hidden aspect-[1000/560] max-w-5xl overflow-hidden rounded-[28px] md:block">
          <svg aria-hidden="true" viewBox="0 0 1000 560" className="absolute inset-0 size-full">
            {integrations.map((item, i) => (
              <ConnectionLine key={item.href} d={curve(POS[i])} tone={statuses[item.status].tone} delay={i * 0.35} />
            ))}
            <circle cx={HUB.x} cy={HUB.y} r="70" fill="none" stroke="var(--accent)" strokeOpacity="0.15" strokeWidth="1" className="conn-ring" />
          </svg>

          {/* Hub */}
          <div
            className="absolute grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-3xl bg-accent text-xl font-bold text-on-accent shadow-[0_0_60px_-10px_var(--accent)]"
            style={{ left: `${HUB.x / 10}%`, top: `${(HUB.y / 560) * 100}%` }}
          >
            247
          </div>

          {/* Tools */}
          {integrations.map((item, i) => {
            const Icon = item.icon
            const status = statuses[item.status]
            return (
              <SmartLink
                key={item.href}
                href={item.href}
                className="group absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-2xl border border-border bg-surface px-3 py-2 transition-[border-color,translate] duration-300 hover:-translate-y-[calc(50%+2px)] hover:border-accent"
                style={{ left: `${POS[i].x / 10}%`, top: `${(POS[i].y / 560) * 100}%` }}
              >
                <span className="grid size-8 place-items-center rounded-lg bg-accent-soft text-accent">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <span>
                  <span className="block whitespace-nowrap text-sm font-semibold">{item.name}</span>
                  <span
                    className={cn(
                      'block whitespace-nowrap text-[11px]',
                      status.tone === 'ok' ? 'text-ok-text' : status.tone === 'warn' ? 'text-warn-text' : 'text-faint',
                    )}
                  >
                    {status.label}
                  </span>
                </span>
              </SmartLink>
            )
          })}
        </div>

        {/* Phones: simple status list */}
        <ul className="mt-8 grid gap-2 md:hidden">
          {integrations.map((item) => {
            const status = statuses[item.status]
            return (
              <li key={item.href}>
                <SmartLink href={item.href} className="glass flex items-center justify-between rounded-2xl px-4 py-3">
                  <span className="font-semibold">{item.name}</span>
                  <span className={cn('text-xs', status.tone === 'ok' ? 'text-ok-text' : status.tone === 'warn' ? 'text-warn-text' : 'text-faint')}>{status.label}</span>
                </SmartLink>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
