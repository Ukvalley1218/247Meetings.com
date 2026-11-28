import { ArrowRight, Check } from 'lucide-react'
import SmartLink from '@/components/ui/SmartLink'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/cn'
import Reveal from './Reveal'

const markerTones = {
  accent: 'border-accent-line bg-accent-soft text-accent',
  ok: 'border-transparent bg-ok-soft text-ok-text',
  warn: 'border-transparent bg-warn-soft text-warn-text',
}

/**
 * Vertical timeline for step-by-step and Day 0 → Day N stories.
 * `items`: [{ label?, title, text, icon?, tone?, bullets?, link? }]
 * The line draws itself as the timeline scrolls into view.
 */
export default function Timeline({ items, className }) {
  const [ref, inView] = useInView()

  return (
    <ol ref={ref} className={cn('relative mx-auto max-w-3xl', className)}>
      <span
        aria-hidden="true"
        className="absolute bottom-6 left-5 top-6 w-px origin-top bg-gradient-to-b from-accent via-accent-line to-ok transition-transform duration-[1400ms] ease-out"
        style={{ transform: `scaleY(${inView ? 1 : 0})` }}
      />
      {items.map((item, i) => {
        const Icon = item.icon
        return (
          <Reveal as="li" key={`${item.label}-${item.title}`} delay={i * 80} className="relative pb-10 pl-16 last:pb-0">
            <span
              className={cn(
                'absolute left-0 top-0 grid size-10 place-items-center rounded-full border text-sm font-bold shadow-[0_0_0_6px_var(--bg)]',
                markerTones[item.tone ?? 'accent'],
              )}
            >
              {Icon ? <Icon aria-hidden="true" className="size-4" /> : i + 1}
            </span>
            <div className="rounded-card border border-border bg-surface p-5 shadow-card transition-colors hover:border-accent-line sm:p-6">
              {item.label && <p className="text-xs font-semibold text-accent">{item.label}</p>}
              <h3 className="mt-1 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
              {item.bullets && (
                <ul className="mt-4 space-y-2 text-sm">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5">
                      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
              {item.link && (
                <SmartLink
                  href={item.link.href}
                  className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                >
                  {item.link.label}
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                </SmartLink>
              )}
            </div>
          </Reveal>
        )
      })}
    </ol>
  )
}
