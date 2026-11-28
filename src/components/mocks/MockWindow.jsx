import Badge from '@/components/ui/Badge'
import { useI18n } from '@/hooks/useI18n'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/cn'

/**
 * Browser-style frame for HTML product mock-ups (WEBSITE_SPEC.md §5).
 * Decorative: screen readers get a short label instead of the fake UI.
 */
export default function MockWindow({ title, label, className, children }) {
  const { t } = useI18n()
  // Screens "come alive" when they scroll into view: rows build in one by one (CSS, once).
  const [ref, inView] = useInView()
  return (
    <figure
      ref={ref}
      role="img"
      aria-label={label}
      className={cn('overflow-hidden rounded-card border border-border bg-surface shadow-pop', className)}
    >
      <div aria-hidden="true" className="flex items-center gap-3 border-b border-border bg-surface-2 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
        </span>
        <span className="mock-live-dot size-1.5 shrink-0 rounded-full bg-ok" />
        <span className="truncate text-xs font-medium text-muted">{title}</span>
        <Badge className="ml-auto">{t('common.exampleData', 'Example data')}</Badge>
      </div>
      <div aria-hidden="true" className={cn('mock-anim p-4 sm:p-5', inView && 'is-live')}>
        {children}
      </div>
    </figure>
  )
}
