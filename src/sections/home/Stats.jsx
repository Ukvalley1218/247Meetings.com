import Section from '@/components/layout/Section'
import Reveal from '@/components/marketing/Reveal'
import StatItem from '@/components/marketing/StatItem'
import Card from '@/components/ui/Card'
import { stats } from '@/content/home'
import { useHomeText } from '@/content/i18n/home'

const tints = ['var(--stage-reply)', 'var(--stage-email)', 'var(--stage-meet)', 'var(--stage-lead)']

/** Product facts, not customer metrics (no fake social proof, WEBSITE_SPEC.md §13). Glass cards, one stage tint each. */
export default function Stats() {
  const { stats: text } = useHomeText()
  return (
    <Section aria-labelledby="stats-heading">
      <h2 id="stats-heading" className="sr-only">
        {text.heading}
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal as="li" key={stat.label} delay={i * 90}>
            <Card tilt className="relative h-full overflow-hidden p-6 lg:p-7">
              <span aria-hidden="true" className="absolute inset-x-6 top-0 h-1 rounded-b-full" style={{ backgroundColor: tints[i] }} />
              <StatItem value={stat.value} label={text.items[i].label} />
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
