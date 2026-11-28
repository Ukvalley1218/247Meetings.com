import { ArrowRight, Check, ShieldCheck } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import FaqSection from '@/components/marketing/FaqSection'
import FeatureRow from '@/components/marketing/FeatureRow'
import PermissionList from '@/components/marketing/PermissionList'
import RelatedLinks from '@/components/marketing/RelatedLinks'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import SplitHero from '@/components/marketing/SplitHero'
import { MockByName } from '@/components/mocks'
import Button from '@/components/ui/Button'
import IconTile from '@/components/ui/IconTile'
import * as securityContent from '@/content/pages/security'
import { useContent } from '@/content/i18n/registry'
import PageMeta from '@/components/layout/PageMeta'
import { spotlightHandlers } from '@/lib/spotlight'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'

/** P008 · Template T14: controls · Google scopes · domain safety · responsible AI · FAQ. */
export default function SecurityPage() {
  const { securityPage: page } = useContent('pages/security', securityContent)
  const pageMeta = page.meta
  const { labels } = page

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { label: labels.home, href: '/' },
            { label: labels.security, href: '/security' },
          ]),
          faqJsonLd(page.faqs),
        ]}
      />

      <SplitHero
        breadcrumbs={[{ label: labels.security }]}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        description={page.hero.description}
        actions={
          <>
            <Button href="/contact" size="lg" icon={ArrowRight}>
              {labels.talkToUs}
            </Button>
            <Button href="/trust" size="lg" variant="secondary">
              {labels.trustCenter}
            </Button>
          </>
        }
        visual={<MockByName name="team" />}
      />

      <Section>
        <SectionHeading eyebrow={page.controls.eyebrow} title={page.controls.title} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {page.controls.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 3) * 90}>
              <div
                className="spotlight group flex h-full flex-col rounded-card border border-border bg-surface p-6 shadow-card transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent-line"
                {...spotlightHandlers}
              >
                <IconTile icon={item.icon} className="transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow={page.scopes.eyebrow} title={page.scopes.title} description={page.scopes.description} />
        <div className="mt-12">
          <PermissionList items={page.scopes.items} />
        </div>
      </Section>

      <Section>
        <FeatureRow {...page.domain} visual={<MockByName name={page.domain.visual} />} />
      </Section>

      <Section tone="muted">
        <Reveal className="mx-auto max-w-3xl rounded-[20px] border border-border bg-bg p-6 shadow-card sm:p-10">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-[10px] bg-accent-soft text-accent">
              <ShieldCheck aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="text-xs font-semibold text-accent">{page.ai.eyebrow}</p>
              <h2 className="text-2xl font-semibold tracking-[-0.045em]">{page.ai.title}</h2>
            </div>
          </div>
          <ul className="mt-6 space-y-4">
            {page.ai.points.map((point) => (
              <li key={point} className="flex gap-3 leading-relaxed">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-ok-soft text-ok-text">
                  <Check aria-hidden="true" className="size-3" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <FaqSection items={page.faqs} title={labels.faqTitle} tone="default" />
      <RelatedLinks eyebrow={labels.learnMore} title={labels.relatedTitle} items={page.related} tone="muted" />
      <CtaBand {...page.cta} />
    </>
  )
}
