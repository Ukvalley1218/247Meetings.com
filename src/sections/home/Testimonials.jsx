import Section from '@/components/layout/Section'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import TestimonialCard from '@/components/marketing/TestimonialCard'
import { testimonials } from '@/content/testimonials'
import { useHomeText } from '@/content/i18n/home'

/** Testimonials as glass cards with a gentle 3D hover tilt. SAMPLE quotes until real ones are approved. */
export default function Testimonials() {
  const { testimonials: text } = useHomeText()
  return (
    <Section id="testimonials" className="sky">
      <SectionHeading
        eyebrow={text.eyebrow}
        title={text.title}
        description={text.description}
      />
      <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item, i) => (
          <Reveal as="li" key={`${item.name}-${i}`} delay={i * 90}>
            <TestimonialCard {...item} {...text.items[i]} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
