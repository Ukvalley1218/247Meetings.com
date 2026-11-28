import { ArrowRight, Building, ShieldCheck } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import FaqSection from '@/components/marketing/FaqSection'
import PainChips from '@/components/marketing/PainChips'
import PersonaCard from '@/components/marketing/PersonaCard'
import RelatedLinks from '@/components/marketing/RelatedLinks'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import DayStrip from '@/components/marketing/DayStrip'
import SplitHero from '@/components/marketing/SplitHero'
import ThreadShowcase from '@/components/marketing/ThreadShowcase'
import { MockByName } from '@/components/mocks'
import Button from '@/components/ui/Button'
import { industryPageBySlug } from '@/content/industries'
import { industries } from '@/content/nav'
import { useNavText } from '@/content/i18n/nav'
import { useI18n } from '@/hooks/useI18n'
import { localizeModule } from '@/content/i18n/registry'
import { site } from '@/content/site'
import PageMeta from '@/components/layout/PageMeta'
import { spotlightHandlers } from '@/lib/spotlight'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'

/**
 * T5 · Industry page (WEBSITE_SPEC.md §6): industry pain hero · sample personas ·
 * sample email thread (labelled Example) · plays · compliance notes · FAQ · related · CTA.
 * Copy lives in content/industries/<slug>.js.
 */
export default function IndustryTemplate({ page }) {
  const { t, locale } = useI18n()
  const tr = useNavText()
  const nav = industries.find((i) => i.href === `/industries/${page.slug}`)
  const label = tr(nav.label)
  const pageMeta = page.meta

  const related = page.related.map((slug) => {
    const item = industries.find((i) => i.href === `/industries/${slug}`)
    const content = industryPageBySlug[slug]
    const localized = content ? localizeModule({ default: content }, `industries/${slug}`, locale).default : undefined
    return { label: tr(item.label), title: localized?.hero.title ?? item.title, href: item.href, icon: content?.icon ?? Building }
  })

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { label: t('common.home', 'Home'), href: '/' },
            { label, href: nav.href },
          ]),
          faqJsonLd(page.faqs),
        ]}
      />

      <SplitHero
        breadcrumbs={[{ label: t('industry.breadcrumbs', 'Industries') }, { label }]}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        description={page.hero.description}
        actions={
          <>
            <Button href={site.demoPath} size="lg" icon={ArrowRight}>
              {t('industry.bookDemo', 'Book a demo')}
            </Button>
            <Button href="#example" size="lg" variant="secondary">
              {t('industry.sampleThread', 'See a sample thread')}
            </Button>
          </>
        }
        visual={<MockByName name={page.hero.visual} />}
      >
        <PainChips pains={page.hero.pains} />
      </SplitHero>

      <DayStrip
        eyebrow={t('industry.dayEyebrow', 'A day with Nova')}
        title={t('industry.dayTitle', 'A careful day of outbound: {label}').replace('{label}', label)}
        description={t('industry.dayDescription', 'The playbook for this market, on the clock.')}
        items={page.plays.items}
        tone="muted"
      />

      <Section>
        <SectionHeading eyebrow={t('industry.personasEyebrow', 'Sample personas')} title={page.personas.title} description={page.personas.description} />
        <ul className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2">
          {page.personas.items.map((persona, i) => (
            <Reveal as="li" key={persona.title} delay={i * 100}>
              <PersonaCard {...persona} />
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="example" tone="muted">
        <SectionHeading eyebrow={t('industry.exampleEyebrow', 'Example')} title={page.thread.title} description={page.thread.description} />
        <div className="mt-12">
          <ThreadShowcase thread={page.thread} />
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow={t('industry.playbookEyebrow', 'Playbook')} title={page.plays.title} />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {page.plays.items.map((play, i) => (
            <Reveal as="li" key={play.title} delay={i * 90}>
              <div
                className="spotlight flex h-full flex-col rounded-card border border-border bg-surface p-6 shadow-card transition-colors hover:border-accent-line"
                {...spotlightHandlers}
              >
                <span aria-hidden="true" className="text-3xl font-semibold leading-none text-surface-3">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold">{play.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{play.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="muted">
        <Reveal className="mx-auto max-w-3xl rounded-[20px] border border-border bg-bg p-6 shadow-card sm:p-10">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-[10px] bg-ok-soft text-ok-text">
              <ShieldCheck aria-hidden="true" className="size-5" />
            </span>
            <h2 className="text-2xl font-semibold tracking-[-0.045em]">{page.compliance.title}</h2>
          </div>
          <ul className="mt-6 space-y-4">
            {page.compliance.points.map((point) => (
              <li key={point} className="flex gap-3 leading-relaxed">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-border pt-4 text-sm text-muted">{page.compliance.note}</p>
        </Reveal>
      </Section>

      <FaqSection items={page.faqs} title={t('industry.faqTitle', '{label} questions').replace('{label}', label)} tone="default" />
      <RelatedLinks eyebrow={t('industry.otherEyebrow', 'Other industries')} title={t('industry.otherTitle', 'See how Nova works elsewhere')} items={related} tone="muted" />
      <CtaBand title={page.cta?.title} description={page.cta?.description} />
    </>
  )
}
