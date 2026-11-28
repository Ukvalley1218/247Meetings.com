import { ArrowRight } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import WaitlistForm from '@/components/forms/WaitlistForm'
import BeforeAfter from '@/components/marketing/BeforeAfter'
import DataTable from '@/components/marketing/DataTable'
import Reveal from '@/components/marketing/Reveal'
import CtaBand from '@/components/marketing/CtaBand'
import FaqSection from '@/components/marketing/FaqSection'
import FeatureRow from '@/components/marketing/FeatureRow'
import RelatedLinks from '@/components/marketing/RelatedLinks'
import SectionHeading from '@/components/marketing/SectionHeading'
import SplitHero from '@/components/marketing/SplitHero'
import StepFlow from '@/components/marketing/StepFlow'
import { MockByName } from '@/components/mocks'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { featurePageBySlug } from '@/content/features'
import { features } from '@/content/nav'
import { site } from '@/content/site'
import PageMeta from '@/components/layout/PageMeta'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'
import { useNavText } from '@/content/i18n/nav'
import { useI18n } from '@/hooks/useI18n'

const navFor = (slug) => features.find((f) => f.href === `/features/${slug}`)

/**
 * T2 · Feature page (WEBSITE_SPEC.md §6): hero + mock · problem/solution ·
 * benefit rows · how it works · FAQ · related features · CTA band.
 * All copy comes from content/features/<slug>.js; label and H1 from content/nav.js.
 */
export default function FeatureTemplate({ page }) {
  const tr = useNavText()
  const { t } = useI18n()
  const english = navFor(page.slug)
  // Menu label, H1 and badge come from content/nav.js, translated by the menu dictionaries
  const nav = { ...english, label: tr(english.label), title: tr(english.title), badge: tr(english.badge) }
  const pageMeta = page.meta

  const crumbs = [{ label: t('nav.Product', 'Product'), href: '/product' }, { label: nav.label }]
  const related = page.related.map((slug) => {
    const item = navFor(slug)
    return { label: tr(item.label), title: tr(item.title), href: item.href, icon: featurePageBySlug[slug]?.icon }
  })

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          breadcrumbJsonLd([{ label: t('common.home', 'Home'), href: '/' }, crumbs[0], { label: nav.label, href: nav.href }]),
          faqJsonLd(page.faqs),
        ]}
      />

      <SplitHero
        breadcrumbs={crumbs}
        eyebrow={nav.label}
        badge={nav.badge && <Badge tone="warn">{nav.badge}</Badge>}
        title={nav.title}
        description={page.hero.description}
        actions={
          <>
            <Button href={site.demoPath} size="lg" icon={ArrowRight}>
              {t('cta.bookDemo', 'Book a demo')}
            </Button>
            <Button href={page.hero.secondary?.href ?? '#how-it-works'} size="lg" variant="secondary">
              {page.hero.secondary?.label ?? t('feature.seeHow', 'See how it works')}
            </Button>
          </>
        }
        visual={<MockByName name={page.hero.visual} />}
      />

      <Section>
        <SectionHeading eyebrow={t('feature.problem', 'The problem')} title={page.problem.title} description={page.problem.description} />
        <BeforeAfter before={page.problem.before} after={page.problem.after} className="mt-12" />
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow={t('feature.whatItDoes', 'What it does')} title={page.benefitsTitle} />
        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
          {page.benefits.map((benefit, i) => (
            <FeatureRow
              key={i}
              {...benefit}
              visual={<MockByName name={benefit.visual} />}
              reverse={i % 2 === 1}
            />
          ))}
        </div>
      </Section>

      {page.table && (
        <Section>
          <SectionHeading
            eyebrow={page.table.eyebrow ?? t('feature.inDetail', 'In detail')}
            title={page.table.title}
            description={page.table.description}
          />
          <Reveal className="mt-12">
            <DataTable caption={page.table.title} columns={page.table.columns} rows={page.table.rows} />
          </Reveal>
          {page.table.note && <p className="mt-4 text-center text-sm text-muted">{page.table.note}</p>}
        </Section>
      )}

      <Section id="how-it-works" tone={page.table ? 'muted' : 'default'}>
        <SectionHeading eyebrow={t('feature.howItWorks', 'How it works')} title={page.steps.title} />
        <StepFlow steps={page.steps.items} className="mt-14" />
      </Section>

      {page.waitlist && (
        <Section id="waitlist">
          <Reveal className="mx-auto max-w-3xl rounded-[20px] border border-accent-line bg-surface p-6 shadow-pop sm:p-10">
            <Badge tone="warn">{t('feature.earlyAccess', 'Early access')}</Badge>
            <h2 className="mt-4 text-[1.75rem] font-semibold tracking-[-0.045em] lg:text-[2.25rem]">{page.waitlist.title}</h2>
            <p className="mb-8 mt-3 text-lg leading-relaxed text-muted">{page.waitlist.description}</p>
            <WaitlistForm />
          </Reveal>
        </Section>
      )}

      <FaqSection items={page.faqs} title={t('feature.questions', '{label} questions').replace('{label}', nav.label)} />
      <RelatedLinks items={related} />
      <CtaBand title={page.cta?.title} description={page.cta?.description} />
    </>
  )
}
