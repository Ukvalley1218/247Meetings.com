import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/cn'
import Reveal from './Reveal'

const columns = { 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5' }

/**
 * Numbered process. Vertical on mobile, a row on desktop, with a connecting
 * line that draws itself when it scrolls into view. `steps`: [{ title, text }]
 */
export default function StepFlow({ steps, className }) {
  const [ref, inView] = useInView()
  const n = steps.length

  return (
    <ol
      ref={ref}
      className={cn('relative grid gap-8 lg:gap-6', columns[Math.min(Math.max(n, 3), 5)], className)}
      style={{ '--n': n }}
    >
      {/* Vertical line (mobile) */}
      <span
        aria-hidden="true"
        className="absolute bottom-5 left-5 top-5 w-px origin-top bg-gradient-to-b from-accent to-accent-line transition-transform duration-1000 ease-out lg:hidden"
        style={{ transform: `scaleY(${inView ? 1 : 0})` }}
      />
      {/* Horizontal line (desktop): from the first circle to the last */}
      <span
        aria-hidden="true"
        className="absolute left-5 top-5 hidden h-px origin-left bg-gradient-to-r from-accent to-accent-line transition-transform duration-1000 ease-out lg:block"
        style={{
          right: 'calc((100% - (var(--n) - 1) * 1.5rem) / var(--n) - 1.25rem)',
          transform: `scaleX(${inView ? 1 : 0})`,
        }}
      />
      {steps.map((step, i) => (
        <Reveal as="li" key={step.title} delay={i * 120} className="relative flex gap-4 lg:block">
          <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-accent-line bg-surface text-sm font-bold text-accent shadow-[0_0_0_6px_var(--bg)]">
            {i + 1}
          </span>
          <div className="pt-1.5 lg:mt-5 lg:pt-0">
            <h3 className="font-bold">{step.title}</h3>
            <p className="mt-1.5 leading-relaxed text-muted">{step.text}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  )
}
