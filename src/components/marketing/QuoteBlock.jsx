import { Quote } from 'lucide-react'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import Reveal from './Reveal'

/** Large single quote for mini case studies. Flag sample quotes with `placeholder`. */
export default function QuoteBlock({ text, name, role, placeholder }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)

  return (
    <Reveal variant="scale" className="relative mx-auto max-w-4xl" data-placeholder={placeholder || undefined}>
      <figure className="relative overflow-hidden rounded-[20px] border border-accent-line bg-surface p-8 shadow-pop sm:p-12">
        <div aria-hidden="true" className="blob float-a -right-20 -top-20 size-64 bg-accent opacity-20!" />
        <div className="relative flex items-start justify-between gap-4">
          <Quote aria-hidden="true" className="size-10 text-accent" />
          {placeholder && <PlaceholderTag />}
        </div>
        <blockquote className="relative mt-6 text-balance text-xl font-semibold leading-relaxed sm:text-2xl">{text}</blockquote>
        <figcaption className="relative mt-8 flex items-center gap-4">
          <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-accent text-sm font-bold text-on-accent">
            {initials}
          </span>
          <span>
            <span className="block font-semibold">{name}</span>
            <span className="block text-sm text-muted">{role}</span>
          </span>
        </figcaption>
      </figure>
    </Reveal>
  )
}
