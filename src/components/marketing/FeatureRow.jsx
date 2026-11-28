import { ArrowRight, Check } from 'lucide-react'
import SmartLink from '@/components/ui/SmartLink'
import { cn } from '@/lib/cn'
import Reveal from './Reveal'

/** Text + visual side by side. Set `reverse` on every other row for the alternating layout. */
export default function FeatureRow({ eyebrow, title, text, bullets = [], link, visual, reverse = false }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal variant={reverse ? 'right' : 'left'} className={cn('min-w-0', reverse && 'lg:order-2')}>
        {eyebrow && <p className="mb-3 text-sm font-semibold text-accent">{eyebrow}</p>}
        <h3 className="text-balance text-2xl font-semibold tracking-[-0.045em] lg:text-[2rem]">{title}</h3>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-muted">{text}</p>
        {bullets.length > 0 && (
          <ul className="mt-6 space-y-3">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                  <Check aria-hidden="true" className="size-3.5" />
                </span>
                {bullet}
              </li>
            ))}
          </ul>
        )}
        {link && (
          <SmartLink
            href={link.href}
            className="group mt-6 inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"
          >
            {link.label}
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </SmartLink>
        )}
      </Reveal>
      <Reveal variant="scale" delay={120} className={cn('min-w-0', reverse && 'lg:order-1')}>
        {visual}
      </Reveal>
    </div>
  )
}
