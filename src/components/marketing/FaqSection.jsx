import { ArrowRight } from 'lucide-react'
import Section from '@/components/layout/Section'
import SectionHeading from '@/components/marketing/SectionHeading'
import Accordion from '@/components/ui/Accordion'
import SmartLink from '@/components/ui/SmartLink'
import { useI18n } from '@/hooks/useI18n'

/**
 * Reusable FAQ block. `items`: [{ question, answer }].
 * `labels` overrides the block's own words ({ eyebrow, stillHaveQuestions, talkToUs, seeAll }) for translations.
 */
export default function FaqSection({ items, title: titleProp, tone = 'muted', labels: labelsProp }) {
  const { t } = useI18n()
  const labels = labelsProp ?? {
    eyebrow: t('common.faq.eyebrow', 'FAQ'),
    stillHaveQuestions: t('common.faq.stillHaveQuestions', 'Still have questions?'),
    talkToUs: t('common.faq.talkToUs', 'Talk to us'),
    seeAll: t('common.faq.seeAll', 'See all FAQs'),
  }
  const title = titleProp ?? t('common.faq.title', 'Frequently asked questions')
  return (
    <Section id="faq" tone={tone}>
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <SectionHeading align="left" eyebrow={labels.eyebrow} title={title}>
          <p className="mt-4 text-muted">
            {labels.stillHaveQuestions}{' '}
            <SmartLink href="/contact" className="font-semibold text-accent hover:underline">
              {labels.talkToUs}
            </SmartLink>
          </p>
          <SmartLink
            href="/faq"
            className="mt-3 inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"
          >
            {labels.seeAll}
            <ArrowRight aria-hidden="true" className="size-4" />
          </SmartLink>
        </SectionHeading>
        <Accordion items={items} />
      </div>
    </Section>
  )
}
