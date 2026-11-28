import { cn } from '@/lib/cn'

/** Small label above a heading: a pipeline node (rotated square) and the text. */
export default function Eyebrow({ className, children }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 text-sm font-semibold text-accent', className)}>
      <span aria-hidden="true" className="size-2 rotate-45 rounded-[2px] bg-accent shadow-[0_0_0_3px_var(--accent-soft)]" />
      {children}
    </span>
  )
}
