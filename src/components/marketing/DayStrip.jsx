import Container from '@/components/layout/Container'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import { cn } from '@/lib/cn'
import { useI18n } from '@/hooks/useI18n'

/** Example times used when items have no label of their own (marked as an example day). */
const EXAMPLE_TIMES = ['08:30', '09:42', '11:15', '14:05', '16:30', '21:10']
const MD_COLS = { 1: 'md:grid-cols-1', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-4', 5: 'md:grid-cols-3 lg:grid-cols-5', 6: 'md:grid-cols-3 lg:grid-cols-6' }
const STAGE_COLORS = ['var(--stage-email)', 'var(--stage-reply)', 'var(--stage-meet)', 'var(--stage-lead)', 'var(--stage-email)', 'var(--stage-reply)']

/**
 * "A day with Nova": a 24-hour track with a glowing marker sweeping along it, a dot per moment
 * and a card per step. `items`: [{ label?, title, text }]. Items without labels get example
 * clock times, and the strip says so. Shared by the solution, industry and use-case templates.
 */
export default function DayStrip({ id, eyebrow, title, description, items, tone }) {
  const { t } = useI18n()
  const example = items.some((item) => !item.label)
  const labelled = items.map((item, i) => ({ ...item, when: item.label ?? EXAMPLE_TIMES[i % EXAMPLE_TIMES.length] }))
  const cols = Math.min(labelled.length, 6)

  return (
    <section id={id} className={cn('relative py-14 lg:py-20', tone === 'muted' && 'sky')}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />

        <div className="relative mt-12">
          {/* The track: a 24h line with a marker sweeping like a clock hand */}
          <div aria-hidden="true" className="relative mx-2 hidden h-6 md:block">
            <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-border via-border-strong to-border" />
            <span className="day-sweep absolute top-1/2 size-3 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_18px_var(--accent)]" />
            {example && (
              <>
                <span className="absolute -top-5 left-0 text-xs text-faint tabular-nums">00:00</span>
                <span className="absolute -top-5 right-0 text-xs text-faint tabular-nums">24:00</span>
              </>
            )}
          </div>

          <ol className={cn('mt-2 grid gap-4 sm:grid-cols-2', MD_COLS[cols])}>
            {labelled.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 90} className="min-w-0">
                <div className="relative h-full">
                  <span
                    aria-hidden="true"
                    className="absolute -top-[1.35rem] left-5 hidden size-3 rounded-full border-2 border-bg md:block"
                    style={{ backgroundColor: STAGE_COLORS[i % STAGE_COLORS.length] }}
                  />
                  <div className="glass h-full rounded-[20px] p-5">
                    <p className="font-display text-sm font-semibold tabular-nums" style={{ color: STAGE_COLORS[i % STAGE_COLORS.length] }}>
                      {item.when}
                    </p>
                    <h3 className="mt-2 text-base font-semibold leading-snug">{item.title}</h3>
                    {item.text && <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>}
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
          {example && <p className="mt-4 text-xs text-faint">{t('dayStrip.exampleNote', 'Example day: times are illustrative.')}</p>}
        </div>
      </Container>
    </section>
  )
}
