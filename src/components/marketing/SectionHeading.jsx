import { cn } from '@/lib/cn'
import Eyebrow from '@/components/ui/Eyebrow'
import Reveal from './Reveal'

/** Eyebrow + H2 + description, used at the top of every section. Comes into focus on scroll. */
export default function SectionHeading({ eyebrow, title, description, align = 'center', as: Tag = 'h2', className, children }) {
  return (
    <Reveal className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <Tag className="text-balance text-[2.125rem] leading-[1.05] font-bold tracking-[-0.035em] lg:text-[2.875rem]">{title}</Tag>
      {description && <p className="mt-4 text-pretty text-lg leading-relaxed text-muted">{description}</p>}
      {children}
    </Reveal>
  )
}
