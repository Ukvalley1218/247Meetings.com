import { CalendarCheck, CalendarClock, Clock, ShieldCheck, Video } from 'lucide-react'
import Breadcrumbs from '@/components/layout/Breadcrumbs'
import Container from '@/components/layout/Container'
import DemoForm from '@/components/forms/DemoForm'
import Card from '@/components/ui/Card'
import IconTile from '@/components/ui/IconTile'
import PageMeta from '@/components/layout/PageMeta'
import * as demoContent from '@/content/pages/demo'
import { useContent } from '@/content/i18n/registry'

const expectationIcons = [CalendarCheck, ShieldCheck, Clock]

/** P007 · Template T14. Level C: theme + a calendar-style form panel; no heavy motion on a conversion page. */
export default function DemoPage() {
  const { demoPage: page } = useContent('pages/demo', demoContent)
  const pageMeta = page.meta

  return (
    <section className="sky relative overflow-hidden">
      <PageMeta {...pageMeta} />
      <Container className="relative pb-16 pt-8 lg:pb-24 lg:pt-12">
        <Breadcrumbs items={[{ label: page.breadcrumb }]} />
        <div className="mt-8 grid gap-12 lg:mt-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <h1 className="text-balance text-[2.25rem] font-semibold leading-[1.1] tracking-tight sm:text-[2.75rem] lg:text-[3.25rem]">
              {page.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">{page.intro}</p>
            <ul className="mt-10 space-y-6">
              {page.expectations.map((item, i) => (
                <li key={i} className="flex gap-4">
                  <IconTile icon={expectationIcons[i]} />
                  <div>
                    <h2 className="font-bold">{item.title}</h2>
                    <p className="mt-1 leading-relaxed text-muted">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <Card className="overflow-hidden">
              {/* Calendar-style header: it should feel like booking a slot */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-2/50 px-6 py-4 sm:px-8">
                <p className="flex items-center gap-2.5 text-sm font-semibold">
                  <CalendarClock aria-hidden="true" className="size-4 text-accent" />
                  {page.panel.length}
                  <span className="flex items-center gap-1 text-muted">
                    · <Video aria-hidden="true" className="size-3.5" /> Google Meet
                  </span>
                </p>
                <ul aria-hidden="true" className="flex gap-1.5">
                  {page.panel.weekdays.map((d, i) => (
                    <li
                      key={i}
                      className={
                        i === 1
                          ? 'rounded-lg bg-accent px-2 py-1 text-xs font-semibold text-on-accent'
                          : 'rounded-lg border border-border px-2 py-1 text-xs text-muted'
                      }
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 sm:p-8">
                <h2 className="text-xl font-bold">{page.panel.heading}</h2>
                <p className="mb-6 mt-1 text-sm text-muted">{page.panel.reply}</p>
                <DemoForm text={page.form} />
              </div>
            </Card>

            {/* What happens next, clock style */}
            <ol className="glass mt-6 divide-y divide-border rounded-2xl" aria-label={page.nextLabel}>
              {page.nextSteps.map((step, i) => (
                <li key={i} className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5 px-5 py-3">
                  <span className="font-display text-sm font-semibold text-accent tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span className="w-44 shrink-0 text-sm font-semibold text-fg">{step.when}</span>
                  <span className="text-sm text-muted">{step.what}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  )
}
