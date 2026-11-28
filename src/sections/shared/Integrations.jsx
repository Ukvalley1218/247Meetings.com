import { ArrowRight } from 'lucide-react'
import Section from '@/components/layout/Section'
import IntegrationCard from '@/components/marketing/IntegrationCard'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import SmartLink from '@/components/ui/SmartLink'
import { integrations } from '@/content/integrations'

const defaultText = {
  eyebrow: 'Integrations',
  title: 'Works with the tools you already use',
  description: 'Google Workspace runs the sending and booking. CRMs and lead-data providers plug in around it.',
  seeAll: 'See all integrations',
}

/**
 * Integrations strip (home and product pages). `text` (optional) translates it:
 * { eyebrow, title, description, seeAll, statuses: { [status]: label }, items: [{ name, text }] in card order }.
 */
export default function Integrations({ text = defaultText }) {
  return (
    <Section id="integrations" tone="muted">
      <SectionHeading
        eyebrow={text.eyebrow}
        title={text.title}
        description={text.description}
      />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {integrations.map((item, i) => (
          <Reveal as="li" key={item.name} delay={(i % 4) * 70}>
            <IntegrationCard {...item} {...text.items?.[i]} statusLabel={text.statuses?.[item.status]} />
          </Reveal>
        ))}
        <li>
          <SmartLink
            href="/integrations"
            className="flex h-full min-h-32 items-center justify-center gap-2 rounded-card border border-dashed border-border-strong p-5 font-semibold text-accent transition-colors hover:bg-surface-2"
          >
            {text.seeAll}
            <ArrowRight aria-hidden="true" className="size-4" />
          </SmartLink>
        </li>
      </ul>
    </Section>
  )
}
