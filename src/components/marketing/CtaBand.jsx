import { ArrowRight, CalendarCheck, Mail, Reply, UserRound } from 'lucide-react'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import { cta as defaultCta } from '@/content/home'
import { site } from '@/content/site'
import { useI18n } from '@/hooks/useI18n'

const stages = [
  { icon: UserRound, label: 'Lead', color: 'var(--stage-lead)' },
  { icon: Mail, label: 'Email', color: 'var(--stage-email)' },
  { icon: Reply, label: 'Reply', color: 'var(--stage-reply)' },
  { icon: CalendarCheck, label: 'Meeting', color: 'var(--stage-meet)' },
]

/**
 * End-of-page call to action on every page (WEBSITE_SPEC.md §3): sky glass panel with the pipeline as a strip.
 * `stripLabel` and `stageLabels` (four strings, in stage order) translate the strip; English by default.
 */
export default function CtaBand({
  title = defaultCta.title,
  description = defaultCta.description,
  stripLabel = 'How Nova gets you a meeting',
  stageLabels,
}) {
  const { t } = useI18n()
  return (
    <section className="py-14 lg:py-24">
      <Container>
        <div className="sky glass relative overflow-hidden rounded-[32px] px-6 py-14 text-center sm:px-12 lg:py-20">
          <ol aria-label={stripLabel} className="mx-auto mb-10 flex max-w-md items-center justify-between">
            {stages.map((s, i) => (
              <li key={s.label} className="flex flex-1 items-center last:flex-none">
                <span className="flex flex-col items-center gap-2">
                  <span className="glass grid size-11 place-items-center rounded-2xl" style={{ color: s.color }}>
                    <s.icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="text-xs font-semibold text-muted">{stageLabels?.[i] ?? s.label}</span>
                </span>
                {i < stages.length - 1 && (
                  <span aria-hidden="true" className="mx-2 mb-6 h-px flex-1 bg-gradient-to-r from-border-strong via-accent to-border-strong" />
                )}
              </li>
            ))}
          </ol>
          <h2 className="mx-auto max-w-3xl text-balance text-[2.25rem] leading-[1.05] font-bold tracking-[-0.04em] sm:text-[3rem] lg:text-[3.5rem]">{title === defaultCta.title ? t('ctaBand.title', title) : title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted">{description === defaultCta.description ? t('ctaBand.description', description) : description}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={site.demoPath} size="lg" icon={ArrowRight}>
              {t('cta.bookDemo', 'Book a demo')}
            </Button>
            <Button href={site.startFreeUrl} size="lg" variant="secondary">
              {t('cta.startFree', 'Start free')}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
