import Badge from '@/components/ui/Badge'
import IconTile from '@/components/ui/IconTile'
import SmartLink from '@/components/ui/SmartLink'
import { integrationStatus } from '@/content/integrations'
import { spotlightHandlers } from '@/lib/spotlight'

/** `statusLabel` overrides the status badge text (for translations). */
export default function IntegrationCard({ name, icon, text, status, href, statusLabel }) {
  const meta = integrationStatus[status]
  return (
    <SmartLink
      href={href}
      className="spotlight group flex h-full flex-col rounded-card border border-border bg-surface p-5 shadow-card transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent-line"
      {...spotlightHandlers}
    >
      <div className="flex items-start justify-between gap-3">
        <IconTile icon={icon} size="sm" className="transition-transform duration-300 group-hover:scale-110" />
        <Badge tone={meta.tone}>{statusLabel ?? meta.label}</Badge>
      </div>
      <h3 className="mt-4 font-bold transition-colors group-hover:text-accent">{name}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
    </SmartLink>
  )
}
