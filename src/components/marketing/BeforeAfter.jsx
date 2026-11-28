import { useI18n } from '@/hooks/useI18n'
import { ArrowRight, Check, X } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { cn } from '@/lib/cn'
import Reveal from './Reveal'

/** Problem → solution comparison. `before` / `after`: { title, points: string[] } */
export default function BeforeAfter({ before, after, className }) {
  const { t } = useI18n()
  return (
    <div className={cn('relative grid gap-5 md:grid-cols-2 md:gap-8', className)}>
      <Reveal variant="left" className="rounded-card border border-border bg-surface p-6 sm:p-8">
        <Badge>{t('common.before', 'Before')}</Badge>
        <h3 className="mt-4 text-xl font-bold">{before.title}</h3>
        <ul className="mt-6 space-y-4">
          {before.points.map((point) => (
            <li key={point} className="flex gap-3 text-muted">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-danger-soft text-danger-text">
                <X aria-hidden="true" className="size-3" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </Reveal>

      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 z-10 hidden size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-accent-line bg-surface text-accent shadow-card md:grid"
      >
        <ArrowRight className="size-5" />
      </span>

      <Reveal
        variant="right"
        delay={120}
        className="rounded-card border border-accent bg-surface p-6 shadow-[0_0_0_4px_var(--accent-soft)] sm:p-8"
      >
        <Badge tone="accent">{t('common.with247', 'With 247Meetings')}</Badge>
        <h3 className="mt-4 text-xl font-bold">{after.title}</h3>
        <ul className="mt-6 space-y-4">
          {after.points.map((point) => (
            <li key={point} className="flex gap-3">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-ok-soft text-ok-text">
                <Check aria-hidden="true" className="size-3" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  )
}
