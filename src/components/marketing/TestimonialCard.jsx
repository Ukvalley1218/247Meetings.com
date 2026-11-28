import { Quote } from 'lucide-react'
import Card from '@/components/ui/Card'
import PlaceholderTag from '@/components/ui/PlaceholderTag'

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function TestimonialCard({ quote, name, role, placeholder }) {
  return (
    <Card as="figure" tilt className="flex h-full flex-col p-6" data-placeholder={placeholder || undefined}>
      <div className="flex items-start justify-between gap-3">
        <Quote aria-hidden="true" className="size-7 text-accent" />
        {placeholder && <PlaceholderTag />}
      </div>
      <blockquote className="mt-4 flex-1 leading-relaxed">{quote}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
        <span
          aria-hidden="true"
          className="grid size-10 place-items-center rounded-full bg-accent-soft text-sm font-bold text-accent"
        >
          {initials(name)}
        </span>
        <span>
          <span className="block text-sm font-semibold">{name}</span>
          <span className="block text-sm text-muted">{role}</span>
        </span>
      </figcaption>
    </Card>
  )
}
