import Section from '@/components/layout/Section'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import StepCard from '@/components/marketing/StepCard'
import { howItWorks } from '@/content/home'
import { useHomeText } from '@/content/i18n/home'

export default function HowItWorks() {
  const { howItWorks: text } = useHomeText()
  return (
    <Section id="how-it-works">
      <SectionHeading eyebrow={text.eyebrow} title={text.title} description={text.description} />
      <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {howItWorks.steps.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 90}>
            <StepCard number={i + 1} icon={step.icon} {...text.steps[i]} stepLabel={text.stepLabel} />
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
