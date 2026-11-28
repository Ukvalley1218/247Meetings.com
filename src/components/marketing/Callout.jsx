import { Info } from 'lucide-react'
import { cn } from '@/lib/cn'
import Reveal from './Reveal'

const tones = {
  info: 'border-accent-line bg-accent-soft text-accent',
  warn: 'border-warn bg-warn-soft text-warn-text',
}

/** Highlighted note, e.g. what is available today vs coming soon. */
export default function Callout({ title, text, tone = 'warn', className }) {
  return (
    <Reveal className={cn('mx-auto flex max-w-3xl gap-4 rounded-card border p-5 sm:p-6', tones[tone], className)}>
      <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <div>
        <p className="font-bold">{title}</p>
        <p className="mt-1 leading-relaxed text-fg/80">{text}</p>
      </div>
    </Reveal>
  )
}
