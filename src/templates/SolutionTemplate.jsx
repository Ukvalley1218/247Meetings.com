import { ArrowRight } from 'lucide-react'
import PainChips from '@/components/marketing/PainChips'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import BeforeAfter from '@/components/marketing/BeforeAfter'
import CtaBand from '@/components/marketing/CtaBand'
import FaqSection from '@/components/marketing/FaqSection'
import QuoteBlock from '@/components/marketing/QuoteBlock'
import RelatedLinks from '@/components/marketing/RelatedLinks'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import DayStrip from '@/components/marketing/DayStrip'
import SplitHero from '@/components/marketing/SplitHero'
import WorkflowCard from '@/components/marketing/WorkflowCard'
import { MockByName } from '@/components/mocks'
import Button from '@/components/ui/Button'
import { featurePageBySlug } from '@/content/features'
import { features, roles } from '@/content/nav'
import { useNavText } from '@/content/i18n/nav'
import { useI18n } from '@/hooks/useI18n'
import { site } from '@/content/site'
import PageMeta from '@/components/layout/PageMeta'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'

/**
 * T4 · Solution by role (WEBSITE_SPEC.md §6): pain hero · before/after ·
 * 4 workflows · recommended features · mini case/quote · FAQ · CTA band.
 * Copy lives in content/solutions/<slug>.js; label and H1 in content/nav.js.
 */
export default function SolutionTemplate({ page }) {
  const tr = useNavText()
  const { t } = useI18n()
  const english = roles.find((r) => r.href === `/solutions/${page.slug}`)
  // Menu label and H1 come from content/nav.js, translated by the menu dictionaries
  const nav = { ...english, label: tr(english.label), title: tr(english.title) }
  const pageMeta = page.meta

  const recommended = page.recommended.map((slug) => {
    const item = features.find((f) => f.href === `/features/${slug}`)
    return { label: tr(item.label), title: tr(item.title), href: item.href, icon: featurePageBySlug[slug]?.icon }
  })

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { label: t('common.home', 'Home'), href: '/' },
            { label: nav.label, href: nav.href },
          ]),
          faqJsonLd(page.faqs),
        ]}
      />

      <SplitHero
        breadcrumbs={[{ label: t('solution.solutions', 'Solutions') }, { label: nav.label }]}
        eyebrow={page.hero.eyebrow}
        title={nav.title}
        description={page.hero.description}
        actions={
          <>
            <Button href={site.demoPath} size="lg" icon={ArrowRight}>
              {t('solution.bookDemo', 'Book a demo')}
            </Button>
            <Button href="#workflows" size="lg" variant="secondary">
              {t('solution.seeWorkflows', 'See the workflows')}
            </Button>
          </>
        }
        visual={<MockByName name={page.hero.visual} />}
      >
        <PainChips pains={page.hero.pains} />
      </SplitHero>

      <DayStrip
        eyebrow={t('solution.dayWithNova', 'A day with Nova')}
        title={t('solution.dayOf', 'A day of outbound for {label}').replace('{label}', nav.label)}
        description={t('solution.dayDesc', 'The workflows below, on the clock. Nova keeps going while you do other work.')}
        items={page.workflows.items.map(({ title, text }) => ({ title, text }))}
        tone="muted"
      />

      <Section>
        <SectionHeading eyebrow={t('solution.beforeAfter', 'Before and after')} title={page.beforeAfter.title} description={page.beforeAfter.description} />
        <BeforeAfter before={page.beforeAfter.before} after={page.beforeAfter.after} className="mt-12" />
      </Section>

      <Section id="workflows" tone="muted">
        <SectionHeading eyebrow={t('solution.workflows', 'Workflows')} title={page.workflows.title} description={page.workflows.description} />
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {page.workflows.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 2) * 100}>
              <WorkflowCard number={i + 1} {...item} />
            </Reveal>
          ))}
        </ul>
      </Section>

      <RelatedLinks eyebrow={t('solution.recommended', 'Recommended')} title={t('solution.recommendedTitle', 'The features that matter most for you')} items={recommended} />

      {page.quote && (
        <Section tone="muted">
          <QuoteBlock {...page.quote} />
        </Section>
      )}

      <FaqSection items={page.faqs} title={t('solution.questionsFrom', 'Questions from {label}').replace('{label}', nav.label.toLowerCase())} tone="default" />
      <CtaBand title={page.cta?.title} description={page.cta?.description} />
    </>
  )
}
