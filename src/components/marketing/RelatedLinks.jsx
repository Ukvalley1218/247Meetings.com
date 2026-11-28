import { ArrowUpRight, Sparkles } from 'lucide-react'
import Section from '@/components/layout/Section'
import IconTile from '@/components/ui/IconTile'
import SmartLink from '@/components/ui/SmartLink'
import { spotlightHandlers } from '@/lib/spotlight'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { useI18n } from '@/hooks/useI18n'

/** Internal links block for the end of every template. `items`: [{ label, title, href, icon? }] */
export default function RelatedLinks({ title: titleProp, eyebrow: eyebrowProp, items, tone = 'default' }) {
  const { t } = useI18n()
  const title = titleProp ?? t('common.related.title', 'Related features')
  const eyebrow = eyebrowProp ?? t('common.related.eyebrow', 'Keep exploring')
  return (
    <Section tone={tone}>
      <SectionHeading align="left" eyebrow={eyebrow} title={title} />
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {items.map((item, i) => (
          <Reveal as="li" key={item.href} delay={i * 90}>
            <SmartLink
              href={item.href}
              className="spotlight group flex h-full flex-col rounded-card border border-border bg-surface p-6 shadow-card transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent-line"
              {...spotlightHandlers}
            >
              <div className="flex items-start justify-between">
                <IconTile icon={item.icon ?? Sparkles} />
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 text-faint transition-[color,translate] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </div>
              <p className="mt-5 text-lg font-bold group-hover:text-accent">{item.label}</p>
              {item.title && <p className="mt-1.5 leading-relaxed text-muted">{item.title}</p>}
            </SmartLink>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
