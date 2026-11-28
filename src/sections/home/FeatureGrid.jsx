import Section from '@/components/layout/Section'
import FeatureCard from '@/components/marketing/FeatureCard'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import { featureGrid } from '@/content/home'
import { useHomeText } from '@/content/i18n/home'

export default function FeatureGrid() {
  const { featureGrid: text } = useHomeText()
  return (
    <Section id="features" tone="muted">
      <SectionHeading eyebrow={text.eyebrow} title={text.title} description={text.description} />
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featureGrid.items.map((item, i) => (
          <Reveal as="li" key={item.title} delay={(i % 3) * 90}>
            <FeatureCard
              icon={item.icon}
              href={item.href}
              {...text.items[i]}
              learnMore={text.learnMore}
              learnMoreAbout={text.learnMoreAbout}
            />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
