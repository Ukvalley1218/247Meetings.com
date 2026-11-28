import { useTilt } from '@/hooks/useTilt'
import { cn } from '@/lib/cn'

/** Rounded glass panel. `tilt` adds a gentle 3D hover tilt for interactive cards. */
export default function Card({ as: Tag = 'div', tilt = false, className, children, ...props }) {
  const tiltHandlers = useTilt()
  return (
    <Tag className={cn('glass rounded-card', tilt && 'tilt', className)} {...(tilt ? tiltHandlers : {})} {...props}>
      {children}
    </Tag>
  )
}
