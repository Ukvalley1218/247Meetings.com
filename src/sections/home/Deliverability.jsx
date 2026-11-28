import Section from '@/components/layout/Section'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import AutoBrake from '@/sections/home/control/AutoBrake'
import Button from '@/components/ui/Button'
import IconTile from '@/components/ui/IconTile'
import { deliverability } from '@/content/home'
import { useHomeText } from '@/content/i18n/home'

export default function Deliverability() {
  const { deliverability: text } = useHomeText()
  return (
    <Section id="deliverability">
      <div className="sky glass relative grid items-center gap-12 overflow-hidden rounded-[32px] p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow={text.eyebrow}
            title={text.title}
            description={text.description}
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {deliverability.items.map((item, i) => (
              <Reveal as="li" key={item.title} variant="left" delay={i * 70} className="flex gap-4">
                <IconTile icon={item.icon} size="sm" />
                <div>
                  <h3 className="font-semibold tracking-[-0.02em]">{text.items[i].title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{text.items[i].text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Button href="/tools/deliverability-checker" variant="secondary" className="mt-10">
            {text.button}
          </Button>
        </div>
        <Reveal variant="right">
          <AutoBrake />
        </Reveal>
      </div>
    </Section>
  )
}
