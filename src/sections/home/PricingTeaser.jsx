import { ArrowRight } from 'lucide-react'
import Section from '@/components/layout/Section'
import PricingCard from '@/components/marketing/PricingCard'
import SectionHeading from '@/components/marketing/SectionHeading'
import SmartLink from '@/components/ui/SmartLink'
import { plans } from '@/content/pricing'
import { useHomeText } from '@/content/i18n/home'

export default function PricingTeaser() {
  const { pricingTeaser: text } = useHomeText()
  const labels = { recommended: text.recommended, perMonth: text.perMonth, custom: text.custom }
  /** Plan data (prices, links) with the plan's words in the current language. */
  const selfServePlans = plans
    .filter((plan) => plan.price)
    .map((plan) => {
      const words = text.plans[plan.id]
      if (!words) return plan
      return {
        ...plan,
        name: words.name,
        pitch: words.pitch,
        cta: { ...plan.cta, label: words.cta },
        features: plan.features.map((feature, i) => words.features[i] ?? feature),
      }
    })

  return (
    <Section id="pricing">
      <SectionHeading eyebrow={text.eyebrow} title={text.title} description={text.description} />
      <ul className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
        {selfServePlans.map((plan) => (
          <li key={plan.id}>
            <PricingCard plan={plan} maxFeatures={3} labels={labels} />
          </li>
        ))}
      </ul>
      <p className="mt-8 text-center text-muted">
        {text.needMore}{' '}
        <SmartLink href="/pricing" className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
          {text.compareAll}
          <ArrowRight aria-hidden="true" className="size-4" />
        </SmartLink>
      </p>
    </Section>
  )
}
