import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/cn'

const variants = {
  up: '',
  scale: 'reveal-scale',
  left: 'reveal-left',
  right: 'reveal-right',
}

/**
 * Animates children in once they scroll into view.
 * `variant`: 'up' | 'scale' | 'left' | 'right'. Disabled under reduced motion (see index.css).
 */
export default function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className, children, ...props }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      className={cn('reveal', variants[variant], inView && 'is-visible', className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...props}
    >
      {children}
    </Tag>
  )
}
