import { ArrowRight } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import BeforeAfter from '@/components/marketing/BeforeAfter'
import CtaBand from '@/components/marketing/CtaBand'
import FaqSection from '@/components/marketing/FaqSection'
import SectionHeading from '@/components/marketing/SectionHeading'
import SplitHero from '@/components/marketing/SplitHero'
import { MockByName } from '@/components/mocks'
import Button from '@/components/ui/Button'
import * as productContent from '@/content/pages/product'
import { useContent } from '@/content/i18n/registry'
import { useHomeText } from '@/content/i18n/home'
import { useI18n } from '@/hooks/useI18n'
import { site } from '@/content/site'
import PageMeta from '@/components/layout/PageMeta'
import { breadcrumbJsonLd, faqJsonLd, softwareJsonLd } from '@/lib/seo'
import FeatureMap from '@/sections/product/FeatureMap'
import LoopTour from '@/sections/product/LoopTour'
import AutonomyLevels from '@/sections/shared/AutonomyLevels'
import Integrations from '@/sections/shared/Integrations'

/** P002 · Template T14 (generic content page built from section components). */
export default function ProductPage() {
  const { productPage: page } = useContent('pages/product', productContent)
  const { t } = useI18n()
  const homeText = useHomeText()
  const pageMeta = page.meta

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          softwareJsonLd(),
          breadcrumbJsonLd([
            { label: t('common.home', 'Home'), href: '/' },
            { label: page.breadcrumb, href: '/product' },
          ]),
          faqJsonLd(page.faqs),
        ]}
      />

      <SplitHero
        breadcrumbs={[{ label: page.breadcrumb }]}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        description={page.hero.description}
        actions={
          <>
            <Button href={site.demoPath} size="lg" icon={ArrowRight}>
              {t('cta.bookDemo', 'Book a demo')}
            </Button>
            <Button href="/how-it-works" size="lg" variant="secondary">
              {page.actions.secondary}
            </Button>
          </>
        }
        visual={<MockByName name="flow" />}
      />

      <LoopTour loop={page.loop} />
      <FeatureMap {...page.map} />
      <AutonomyLevels />

      <Section>
        <SectionHeading eyebrow={page.comparison.eyebrow} title={page.comparison.title} description={page.comparison.description} />
        <BeforeAfter before={page.comparison.before} after={page.comparison.after} className="mt-12" />
      </Section>

      <Integrations text={homeText.integrations} />
      <FaqSection items={page.faqs} title={page.faqTitle} tone="default" />
      <CtaBand {...page.cta} />
    </>
  )
}
