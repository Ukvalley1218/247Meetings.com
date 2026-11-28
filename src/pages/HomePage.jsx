import JsonLd from '@/components/layout/JsonLd'
import CtaBand from '@/components/marketing/CtaBand'
import FaqSection from '@/components/marketing/FaqSection'
import PageMeta from '@/components/layout/PageMeta'
import { faqJsonLd, organizationJsonLd } from '@/lib/seo'
import AutonomyDial from '@/sections/home/control/AutonomyDial'
import ClockIndex from '@/sections/home/control/ClockIndex'
import GlobeHero from '@/sections/home/control/GlobeHero'
import IntroFilm from '@/sections/home/control/IntroFilm'
import ReplySorter from '@/sections/home/control/ReplySorter'
import ScrollStory from '@/sections/home/control/ScrollStory'
import Deliverability from '@/sections/home/Deliverability'
import FeatureGrid from '@/sections/home/FeatureGrid'
import HowItWorks from '@/sections/home/HowItWorks'
import LogoStrip from '@/sections/home/LogoStrip'
import PricingTeaser from '@/sections/home/PricingTeaser'
import Stats from '@/sections/home/Stats'
import Testimonials from '@/sections/home/Testimonials'
import Integrations from '@/sections/shared/Integrations'
import ProductTour from '@/sections/shared/ProductTour'
import { useI18n } from '@/hooks/useI18n'
import { useHomeText } from '@/content/i18n/home'

/**
 * P001 · Template T1 (WEBSITE_SPEC.md §6), as the "24/7 control room": a cinematic intro,
 * a globe hero, a scroll story of one lead's day, and simulators that demonstrate the product.
 * Spec sections are all still present, in spec order around the new pieces.
 */
export default function HomePage() {
  const { t } = useI18n()
  const text = useHomeText()
  const pageMeta = {
    title: t('meta.home.title', '247Meetings: AI cold email that books meetings'),
    description: t(
      'meta.home.description',
      'Nova sends your cold emails, follows up, answers every reply and books meetings on your reps’ Google Calendars. You choose how much it does alone.',
    ),
  }

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd data={[organizationJsonLd(), faqJsonLd(text.faq.items)]} />
      <IntroFilm />
      <ClockIndex />
      <GlobeHero />
      <LogoStrip />
      <ScrollStory />
      <HowItWorks />
      <FeatureGrid />
      <ReplySorter />
      <ProductTour text={text.productTour} />
      <AutonomyDial />
      <Deliverability />
      <Integrations text={text.integrations} />
      <Stats />
      <Testimonials />
      <PricingTeaser />
      <FaqSection items={text.faq.items} title={text.faq.title} labels={text.faq} />
      <CtaBand stripLabel={text.ctaBand.ariaLabel} stageLabels={text.ctaBand.stages} />
    </>
  )
}
