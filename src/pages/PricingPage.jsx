import { useState } from 'react'
import { ArrowRight, Calculator } from 'lucide-react'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import FaqSection from '@/components/marketing/FaqSection'
import PageHero from '@/components/marketing/PageHero'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import IconTile from '@/components/ui/IconTile'
import * as faqsContent from '@/content/faqs'
import * as pricingContent from '@/content/pricing'
import { useContent } from '@/content/i18n/registry'
import PageMeta from '@/components/layout/PageMeta'
import FeatureMatrix from '@/sections/pricing/FeatureMatrix'
import PricingPlans from '@/sections/pricing/PricingPlans'
import { planForMailboxes } from '@/sections/pricing/planMatch'

/** P004 · Template T8. */
export default function PricingPage() {
  const { pricingIntro, pricingPage: text } = useContent('pricing', pricingContent)
  const { pricingFaqs } = useContent('faqs', faqsContent)
  // Shared by the plan cards and the comparison table (the matching plan is highlighted in both)
  const [billing, setBilling] = useState('monthly')
  const [mailboxes, setMailboxes] = useState(3)

  return (
    <>
      <PageMeta {...text.meta} />
      <PageHero
        align="center"
        breadcrumbs={[{ label: text.breadcrumb }]}
        title={pricingIntro.title}
        description={pricingIntro.description}
      />
      <PricingPlans billing={billing} onBillingChange={setBilling} mailboxes={mailboxes} onMailboxesChange={setMailboxes} />
      <FeatureMatrix activePlanId={planForMailboxes(mailboxes).id} />

      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          <Card className="flex flex-col p-6 sm:p-8">
            <h2 className="text-2xl font-bold">{text.enterprise.title}</h2>
            <p className="mt-3 flex-1 leading-relaxed text-muted">{text.enterprise.text}</p>
            <Button href="/contact" className="mt-6 w-fit" icon={ArrowRight}>
              {text.enterprise.cta}
            </Button>
          </Card>
          <Card className="flex flex-col p-6 sm:p-8">
            <IconTile icon={Calculator} />
            <h2 className="mt-5 text-2xl font-bold">{text.roi.title}</h2>
            <p className="mt-3 flex-1 leading-relaxed text-muted">{text.roi.text}</p>
            <Button href="/tools/roi-calculator" variant="secondary" className="mt-6 w-fit">
              {text.roi.cta}
            </Button>
          </Card>
        </div>
      </Section>

      <FaqSection items={pricingFaqs} title={text.faqTitle} />
      <CtaBand />
    </>
  )
}
