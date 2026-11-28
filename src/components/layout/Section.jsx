import { cn } from '@/lib/cn'
import Container from './Container'

const tones = {
  default: '',
  muted: 'sky',
}

/** Page section with the spec's vertical rhythm: 56px mobile / 96px desktop. */
export default function Section({ id, tone = 'default', className, containerClassName, children, ...props }) {
  return (
    <section id={id} className={cn('py-14 lg:py-24', tones[tone], className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
