import { cn } from '@/lib/cn'

const tones = {
  accent: 'border-accent-line bg-accent-soft text-accent',
  ok: 'border-transparent bg-ok-soft text-ok-text',
  warn: 'border-transparent bg-warn-soft text-warn-text',
  danger: 'border-transparent bg-danger-soft text-danger-text',
  neutral: 'border-border bg-surface-2 text-muted',
}

export default function Badge({ tone = 'neutral', className, children, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold',
        tones[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
