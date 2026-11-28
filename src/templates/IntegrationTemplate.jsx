import { ArrowRight, Plug } from 'lucide-react'
import Container from '@/components/layout/Container'
import JsonLd from '@/components/layout/JsonLd'
import Callout from '@/components/marketing/Callout'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import DataTable from '@/components/marketing/DataTable'
import FaqSection from '@/components/marketing/FaqSection'
import FeatureRow from '@/components/marketing/FeatureRow'
import LogoLockup from '@/components/marketing/LogoLockup'
import PermissionList from '@/components/marketing/PermissionList'
import RelatedLinks from '@/components/marketing/RelatedLinks'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import SplitHero from '@/components/marketing/SplitHero'
import StepFlow from '@/components/marketing/StepFlow'
import { MockByName } from '@/components/mocks'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import * as integrationIndexContent from '@/content/integrations'
import { integrationCardByHref } from '@/content/integrations'
import { useNavText } from '@/content/i18n/nav'
import { localizeModule } from '@/content/i18n/registry'
import { useI18n } from '@/hooks/useI18n'
import { integrationPages } from '@/content/nav'
import { site } from '@/content/site'
import PageMeta from '@/components/layout/PageMeta'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'

const navFor = (slug) => integrationPages.find((p) => p.href === `/integrations/${slug}`)

/**
 * T3 · Integration page (WEBSITE_SPEC.md §6): hero with logo lockup · what
 * syncs · setup steps · permissions disclosure · FAQ · related integrations.
 * Copy lives in content/integrations/<slug>.js; label and H1 in content/nav.js.
 */
export default function IntegrationTemplate({ page }) {
  const { t, locale } = useI18n()
  const tr = useNavText()
  const localizedIndex = localizeModule(integrationIndexContent, 'integrations/index', locale)
  const nav = navFor(page.slug)
  const status = localizedIndex.integrationStatus[page.status]
  const pageMeta = page.meta

  const label = tr(nav.label)
  const crumbs = [{ label: t('integration.breadcrumbs', 'Integrations'), href: '/integrations' }, { label }]
  const related = page.related.map((slug) => {
    const item = navFor(slug)
    const card = integrationCardByHref[item.href]
    const localizedCard = localizedIndex.integrations.find((c) => c.href === item.href)
    return { label: tr(item.label), title: localizedCard?.text ?? card?.text, href: item.href, icon: card?.icon ?? Plug }
  })

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          breadcrumbJsonLd([{ label: t('common.home', 'Home'), href: '/' }, crumbs[0], { label, href: nav.href }]),
          faqJsonLd(page.faqs),
        ]}
      />

      <SplitHero
        breadcrumbs={crumbs}
        eyebrow={t('integration.eyebrow', 'Integration')}
        badge={<Badge tone={status.tone}>{status.label}</Badge>}
        title={nav.title}
        description={page.hero.description}
        actions={
          <>
            <Button href={site.demoPath} size="lg" icon={ArrowRight}>
              {t('integration.bookDemo', 'Book a demo')}
            </Button>
            <Button href="#setup" size="lg" variant="secondary">
              {t('integration.seeSteps', 'See setup steps')}
            </Button>
          </>
        }
        visual={<LogoLockup icon={page.icon} name={label} status={status} flows={page.hero.flows} />}
      />

      {page.notice && (
        <section className="pt-14 lg:pt-20">
          <Container>
            <Callout {...page.notice} />
          </Container>
        </section>
      )}

      {page.rows && (
        <Section tone="muted">
          <SectionHeading eyebrow={t('integration.howUsed', 'How it is used')} title={page.rowsTitle} />
          <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
            {page.rows.map((row, i) => (
              <FeatureRow key={row.title} {...row} visual={<MockByName name={row.visual} />} reverse={i % 2 === 1} />
            ))}
          </div>
        </Section>
      )}

      <Section>
        <SectionHeading eyebrow={t('integration.syncsEyebrow', 'What syncs')} title={page.syncs.title} description={page.syncs.description} />
        <Reveal className="mt-12">
          <DataTable caption={page.syncs.title} columns={page.syncs.columns} rows={page.syncs.rows} />
        </Reveal>
      </Section>

      <Section id="setup" tone="muted">
        <SectionHeading eyebrow={t('integration.setupEyebrow', 'Setup')} title={page.setup.title} />
        <StepFlow steps={page.setup.steps} className="mt-14" />
      </Section>

      <Section>
        <SectionHeading eyebrow={t('integration.permissionsEyebrow', 'Permissions')} title={page.permissions.title} description={page.permissions.description} />
        <div className="mt-12">
          <PermissionList {...page.permissions} />
        </div>
      </Section>

      <FaqSection items={page.faqs} title={t('integration.faqTitle', '{label} questions').replace('{label}', label)} />
      <RelatedLinks title={t('integration.relatedTitle', 'Related integrations')} items={related} />
      <CtaBand title={page.cta?.title} description={page.cta?.description} />
    </>
  )
}
