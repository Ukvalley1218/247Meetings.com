import { cn } from '@/lib/cn'

/** Square accent-tinted tile holding a lucide icon. */
export default function IconTile({ icon: Icon, size = 'md', className }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-[10px] border border-accent-line bg-accent-soft text-accent',
        size === 'sm' ? 'size-9' : 'size-11',
        className,
      )}
    >
      <Icon aria-hidden="true" className={size === 'sm' ? 'size-4' : 'size-5'} />
    </span>
  )
}
