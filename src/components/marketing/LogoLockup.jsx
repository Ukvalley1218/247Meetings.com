import { ArrowLeftRight } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import ConnectionLine from './ConnectionLine'

/**
 * "247Meetings ⇄ Tool" visual for integration heroes. Uses a generic icon,
 * not the third party's logo (WEBSITE_SPEC.md: no unapproved brand assets).
 */
export default function LogoLockup({ icon: Icon, name, status, flows = [] }) {
  return (
    <figure
      aria-label={`247Meetings connected to ${name}`}
      className="relative rounded-[20px] border border-border bg-surface/90 p-6 shadow-pop backdrop-blur sm:p-10"
    >
      <div aria-hidden="true">
        <div className="flex items-center justify-center gap-3 sm:gap-5">
          <div className="grid size-20 shrink-0 place-items-center rounded-2xl bg-accent text-xl font-semibold text-on-accent shadow-[0_12px_30px_-10px_var(--accent)] sm:size-24 sm:text-2xl">
            247
          </div>
          <div className="relative flex h-10 flex-1 items-center sm:max-w-40">
            <svg aria-hidden="true" viewBox="0 0 160 40" preserveAspectRatio="none" className="h-10 w-full overflow-visible">
              <ConnectionLine d="M160,20 L0,20" tone={status.tone} />
            </svg>
            <span className="absolute left-1/2 grid size-9 -translate-x-1/2 place-items-center rounded-full border border-accent-line bg-surface text-accent shadow-card">
              <ArrowLeftRight className="size-4" />
            </span>
          </div>
          <div className="grid size-20 shrink-0 place-items-center rounded-2xl border border-border-strong bg-bg text-accent sm:size-24">
            <Icon className="size-9 sm:size-10" />
          </div>
        </div>
        <div className="mt-6 flex items-center justify-center gap-3 text-sm font-semibold">
          <span>247Meetings</span>
          <span className="text-faint">+</span>
          <span>{name}</span>
        </div>
        <div className="mt-3 flex justify-center">
          <Badge tone={status.tone}>{status.label}</Badge>
        </div>
        {flows.length > 0 && (
          <ul className="mt-6 flex flex-wrap justify-center gap-2 border-t border-border pt-6">
            {flows.map((flow) => (
              <li key={flow} className="rounded-full border border-border bg-bg px-3 py-1 text-xs font-medium text-muted">
                {flow}
              </li>
            ))}
          </ul>
        )}
      </div>
    </figure>
  )
}
