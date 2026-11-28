import { UserRound } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { spotlightHandlers } from '@/lib/spotlight'
import { useI18n } from '@/hooks/useI18n'

/** Sample buyer persona: { title, company, pain, tone, angle } */
export default function PersonaCard({ title, company, pain, tone, angle }) {
  const { t } = useI18n()
  const rows = [
    [t('persona.corePain', 'Core pain'), pain],
    [t('persona.tone', 'Tone that works'), tone],
    [t('persona.leadWith', 'Lead with'), angle],
  ]
  return (
    <div
      className="spotlight flex h-full flex-col rounded-card border border-border bg-surface p-6 shadow-card transition-colors hover:border-accent-line"
      {...spotlightHandlers}
    >
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
          <UserRound aria-hidden="true" className="size-6" />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold">{title}</h3>
            <Badge>{t('persona.example', 'Example')}</Badge>
          </div>
          <p className="mt-0.5 text-sm text-muted">{company}</p>
        </div>
      </div>
      <dl className="mt-5 space-y-4 border-t border-border pt-5">
        {rows.map(([term, value]) => (
          <div key={term}>
            <dt className="text-xs font-semibold text-accent">{term}</dt>
            <dd className="mt-1 leading-relaxed">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
