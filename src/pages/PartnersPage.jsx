import { ArrowRight, Check } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import PartnerForm from '@/components/forms/PartnerForm'
import CtaBand from '@/components/marketing/CtaBand'
import FaqSection from '@/components/marketing/FaqSection'
import PageHero from '@/components/marketing/PageHero'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import StepFlow from '@/components/marketing/StepFlow'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import IconTile from '@/components/ui/IconTile'
import * as partnersContent from '@/content/pages/partners'
import { useContent } from '@/content/i18n/registry'
import PageMeta from '@/components/layout/PageMeta'
import { spotlightHandlers } from '@/lib/spotlight'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'

/** P094 · Partner program: types · how it works · application form · FAQ. Terms are SAMPLE. */
export default function PartnersPage() {
  const { partnersPage: page } = useContent('pages/partners', partnersContent)
  const pageMeta = page.meta
  const { labels } = page

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { label: labels.home, href: '/' },
            { label: labels.partners, href: '/partners' },
          ]),
          faqJsonLd(page.faqs),
        ]}
      />

      <PageHero
        align="center"
        breadcrumbs={[{ label: labels.partners }]}
        badge={<span className="text-sm font-semibold text-accent">{page.hero.eyebrow}</span>}
        title={page.hero.title}
        description={page.hero.description}
      >
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="#apply" size="lg" icon={ArrowRight}>
            {labels.applyNow}
          </Button>
          <Button href="/solutions/agencies" size="lg" variant="secondary">
            {labels.novaForAgencies}
          </Button>
        </div>
      </PageHero>

      <Section>
        <SectionHeading eyebrow={page.types.eyebrow} title={page.types.title} />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {page.types.items.map((type, i) => (
            <Reveal as="li" key={type.title} delay={i * 90}>
              <div
                className="spotlight group flex h-full flex-col rounded-card border border-border bg-surface p-6 shadow-card transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent-line"
                {...spotlightHandlers}
              >
                <IconTile icon={type.icon} className="transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-5 text-lg font-bold">{type.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{type.text}</p>
                <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm">
                  {type.perks.map((perk) => (
                    <li key={perk} className="flex gap-2.5" data-placeholder={perk.startsWith('Sample') || undefined}>
                      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                      <span className={perk.startsWith('Sample') ? 'text-warn-text' : undefined}>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow={labels.process} title={page.steps.title} />
        <StepFlow steps={page.steps.items} className="mt-14" />
      </Section>

      <Section id="apply">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow={labels.apply} title={labels.applyTitle} description={labels.applyDescription} />
          <Card className="mt-10 p-6 sm:p-8">
            <PartnerForm />
          </Card>
        </div>
      </Section>

      <FaqSection items={page.faqs} title={labels.faqTitle} />
      <CtaBand {...page.cta} />
    </>
  )
}
