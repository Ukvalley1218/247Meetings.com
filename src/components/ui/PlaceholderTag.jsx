import { cn } from '@/lib/cn'

/**
 * Dev-only marker for placeholder content (WEBSITE_SPEC.md §14).
 * Hidden in production builds; the wrapping element should also carry `data-placeholder`.
 */
export default function PlaceholderTag({ label = 'Sample', className }) {
  if (!import.meta.env.DEV) return null
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-dashed border-warn bg-warn-soft px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-warn-text',
        className,
      )}
    >
      {label}
    </span>
  )
}
