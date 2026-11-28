import { ArrowRight } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import FaqSection from '@/components/marketing/FaqSection'
import FeatureRow from '@/components/marketing/FeatureRow'
import PageHero from '@/components/marketing/PageHero'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import Timeline from '@/components/marketing/Timeline'
import { MockByName } from '@/components/mocks'
import Button from '@/components/ui/Button'
import SmartLink from '@/components/ui/SmartLink'
import * as hiwContent from '@/content/pages/how-it-works'
import { useContent } from '@/content/i18n/registry'
import { useI18n } from '@/hooks/useI18n'
import { site } from '@/content/site'
import PageMeta from '@/components/layout/PageMeta'
import SetupClock from '@/sections/how-it-works/SetupClock'
import { spotlightHandlers } from '@/lib/spotlight'
import { breadcrumbJsonLd, faqJsonLd, howToJsonLd } from '@/lib/seo'

/** P003 · Template T14: setup timeline → launch → a lead's lifecycle → your part → FAQ. */
export default function HowItWorksPage() {
  const { howItWorksPage: page } = useContent('pages/how-it-works', hiwContent)
  const { t } = useI18n()
  const pageMeta = page.meta

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { label: t('common.home', 'Home'), href: '/' },
            { label: page.breadcrumb.product, href: '/product' },
            { label: page.breadcrumb.self, href: '/how-it-works' },
          ]),
          howToJsonLd({ name: page.hero.title, description: page.meta.description, steps: page.setup.items }),
          faqJsonLd(page.faqs),
        ]}
      />

      <PageHero
        align="center"
        breadcrumbs={[{ label: page.breadcrumb.product, href: '/product' }, { label: page.breadcrumb.self }]}
        title={page.hero.title}
        description={page.hero.description}
      >
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href={site.demoPath} size="lg" icon={ArrowRight}>
            {t('cta.bookDemo', 'Book a demo')}
          </Button>
          <Button href="#setup" size="lg" variant="secondary">
            {page.actions.setup}
          </Button>
        </div>
      </PageHero>

      <SetupClock setup={page.setup} />

      <Section tone="muted">
        <SectionHeading eyebrow={page.launch.eyebrow} title={page.launch.title} />
        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
          {page.launch.rows.map((row, i) => (
            <FeatureRow key={row.visual} {...row} visual={<MockByName name={row.visual} />} reverse={i % 2 === 1} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow={page.lifecycle.eyebrow} title={page.lifecycle.title} description={page.lifecycle.description} />
        <Timeline items={page.lifecycle.items} className="mt-14" />
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow={page.yourRole.eyebrow} title={page.yourRole.title} description={page.yourRole.description} />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {page.yourRole.items.map((item, i) => (
            <Reveal as="li" key={item.href} delay={i * 90}>
              <div
                className="spotlight flex h-full flex-col rounded-card border border-border bg-bg p-6 transition-colors hover:border-accent-line"
                {...spotlightHandlers}
              >
                <span className="text-4xl font-semibold leading-none text-surface-3" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-muted">{item.text}</p>
                <SmartLink href={item.href} className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
                  {item.link}
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                </SmartLink>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <FaqSection items={page.faqs} title={page.faqTitle} tone="default" />
      <CtaBand {...page.cta} />
    </>
  )
}
