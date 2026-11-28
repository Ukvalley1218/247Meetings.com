import { ArrowRight, Info, Workflow } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import FaqSection from '@/components/marketing/FaqSection'
import RelatedLinks from '@/components/marketing/RelatedLinks'
import Reveal from '@/components/marketing/Reveal'
import ScenarioCard from '@/components/marketing/ScenarioCard'
import SectionHeading from '@/components/marketing/SectionHeading'
import SplitHero from '@/components/marketing/SplitHero'
import StatItem from '@/components/marketing/StatItem'
import ThreadShowcase from '@/components/marketing/ThreadShowcase'
import DayStrip from '@/components/marketing/DayStrip'
import Button from '@/components/ui/Button'
import { featurePageBySlug } from '@/content/features'
import { features, useCases } from '@/content/nav'
import { site } from '@/content/site'
import { useCasePageBySlug } from '@/content/use-cases'
import PageMeta from '@/components/layout/PageMeta'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'

/**
 * T6 · Use case (WEBSITE_SPEC.md §6): scenario hero · Day 0…Day N timeline ·
 * sample thread · KPIs (labelled illustrative) · recommended features · FAQ · related · CTA.
 * Copy lives in content/use-cases/<slug>.js.
 */
export default function UseCaseTemplate({ page }) {
  const nav = useCases.find((u) => u.href === `/use-cases/${page.slug}`)
  const pageMeta = page.meta

  const recommended = page.features.map((slug) => {
    const item = features.find((f) => f.href === `/features/${slug}`)
    return { label: item.label, title: item.title, href: item.href, icon: featurePageBySlug[slug]?.icon }
  })
  const related = page.related.map((slug) => {
    const item = useCases.find((u) => u.href === `/use-cases/${slug}`)
    const content = useCasePageBySlug[slug]
    return { label: item.label, title: content?.hero.title, href: item.href, icon: content?.icon ?? Workflow }
  })

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { label: 'Home', href: '/' },
            { label: nav.label, href: nav.href },
          ]),
          faqJsonLd(page.faqs),
        ]}
      />

      <SplitHero
        breadcrumbs={[{ label: 'Use cases' }, { label: nav.label }]}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        description={page.hero.description}
        actions={
          <>
            <Button href={site.demoPath} size="lg" icon={ArrowRight}>
              Book a demo
            </Button>
            <Button href="#timeline" size="lg" variant="secondary">
              See it day by day
            </Button>
          </>
        }
        visual={<ScenarioCard scenario={page.hero.scenario} />}
      />

      <DayStrip id="timeline" eyebrow="Timeline" title={page.timeline.title} description={page.timeline.description} items={page.timeline.items} />

      <Section tone="muted">
        <SectionHeading eyebrow="Example" title={page.thread.title} description={page.thread.description} />
        <div className="mt-12">
          <ThreadShowcase thread={page.thread} />
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Illustrative KPIs" title={page.kpis.title} description={page.kpis.description} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.kpis.items.map((kpi, i) => (
            <Reveal as="li" key={kpi.label} delay={i * 90} className="rounded-card border border-border bg-surface p-6 shadow-card">
              <StatItem value={kpi.value} label={kpi.label} />
              <p className="mt-2 text-sm text-faint">{kpi.note}</p>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 flex items-center justify-center gap-2 text-center text-sm font-medium text-warn-text">
          <Info aria-hidden="true" className="size-4 shrink-0" />
          {page.kpis.disclaimer}
        </p>
      </Section>

      <RelatedLinks eyebrow="Features used" title="What makes this work" items={recommended} tone="muted" />
      <FaqSection items={page.faqs} title="Questions about this use case" tone="default" />
      <RelatedLinks eyebrow="More use cases" title="Other ways teams use Nova" items={related} tone="muted" />
      <CtaBand title={page.cta?.title} description={page.cta?.description} />
    </>
  )
}
