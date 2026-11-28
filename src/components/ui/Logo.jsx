import { cn } from '@/lib/cn'

/** Text wordmark until real brand assets exist (WEBSITE_SPEC.md §17.3). */
export default function Logo({ className }) {
  return (
    <span className={cn('inline-flex items-center gap-2 text-lg font-semibold tracking-[-0.045em]', className)}>
      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-[9px] bg-accent text-[11px] font-semibold text-on-accent"
      >
        247
      </span>
      <span>
        <span className="text-accent">247</span>Meetings
      </span>
    </span>
  )
}
