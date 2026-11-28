import { ArrowRight } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import FaqSection from '@/components/marketing/FaqSection'
import PageHero from '@/components/marketing/PageHero'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import Badge from '@/components/ui/Badge'
import IconTile from '@/components/ui/IconTile'
import SmartLink from '@/components/ui/SmartLink'
import * as integrationsContent from '@/content/pages/integrations'
import * as integrationIndexContent from '@/content/integrations'
import { useContent } from '@/content/i18n/registry'
import PageMeta from '@/components/layout/PageMeta'
import { spotlightHandlers } from '@/lib/spotlight'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'
import ConnectionMap from '@/sections/integrations/ConnectionMap'
import IntegrationDirectory from '@/sections/integrations/IntegrationDirectory'

/** P031 · Integrations hub: filter by category, search, links to every integration page. */
export default function IntegrationsHubPage() {
  const { integrationsHubPage: page } = useContent('pages/integrations', integrationsContent)
  const { integrations, integrationStatus, integrationCategories } = useContent('integrations/index', integrationIndexContent)
  const pageMeta = page.meta
  const { labels } = page

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { label: labels.home, href: '/' },
            { label: labels.integrations, href: '/integrations' },
          ]),
          faqJsonLd(page.faqs),
        ]}
      />

      <PageHero align="center" breadcrumbs={[{ label: labels.integrations }]} title={page.hero.title} description={page.hero.description} />

      <ConnectionMap labels={labels} integrations={integrations} statuses={integrationStatus} />
      <IntegrationDirectory
        legend={page.legend}
        labels={labels}
        integrations={integrations}
        statuses={integrationStatus}
        categories={integrationCategories}
      />

      <Section tone="muted">
        <SectionHeading eyebrow={labels.developersEyebrow} title={labels.buildTitle} />
        <ul className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          {page.builders.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 90}>
              <SmartLink
                href={item.href}
                className="spotlight group flex h-full flex-col rounded-card border border-border bg-bg p-6 transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent-line"
                {...spotlightHandlers}
              >
                <div className="flex items-start justify-between gap-3">
                  <IconTile icon={item.icon} />
                  {item.badge && <Badge tone="warn">{item.badge}</Badge>}
                </div>
                <h3 className="mt-5 text-lg font-bold group-hover:text-accent">{item.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-muted">{item.text}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  {item.link}
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </SmartLink>
            </Reveal>
          ))}
        </ul>
      </Section>

      <FaqSection items={page.faqs} title={labels.faqTitle} tone="default" />
      <CtaBand {...page.cta} />
    </>
  )
}
