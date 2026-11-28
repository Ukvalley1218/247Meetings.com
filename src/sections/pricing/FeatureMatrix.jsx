import { Fragment } from 'react'
import { Check, Minus } from 'lucide-react'
import Section from '@/components/layout/Section'
import SectionHeading from '@/components/marketing/SectionHeading'
import * as pricingContent from '@/content/pricing'
import { useContent } from '@/content/i18n/registry'
import { cn } from '@/lib/cn'

function Cell({ value, text }) {
  if (value === true) {
    return (
      <>
        <Check aria-hidden="true" className="mx-auto size-5 text-accent" />
        <span className="sr-only">{text.included}</span>
      </>
    )
  }
  if (value === false) {
    return (
      <>
        <Minus aria-hidden="true" className="mx-auto size-5 text-faint" />
        <span className="sr-only">{text.notIncluded}</span>
      </>
    )
  }
  return <span className="text-sm">{value}</span>
}

/** `activePlanId`: the plan matching the visitor's mailbox count; its column is highlighted. */
export default function FeatureMatrix({ activePlanId }) {
  const { featureMatrix, plans, pricingPage } = useContent('pricing', pricingContent)
  const text = pricingPage.matrix
  return (
    <Section id="compare-plans" tone="muted">
      <SectionHeading eyebrow={text.eyebrow} title={text.title} />
      <p className="mt-10 text-center text-sm text-muted md:hidden">{text.swipe}</p>
      <div className="glass mt-4 overflow-x-auto rounded-card md:mt-12 md:overflow-visible">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <caption className="sr-only">{text.caption}</caption>
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="w-1/3 bg-surface px-5 py-4 text-sm font-semibold text-muted md:sticky md:top-[92px] md:z-10 md:rounded-tl-card">
                {text.feature}
              </th>
              {plans.map((plan) => (
                <th
                  key={plan.id}
                  scope="col"
                  className={cn(
                    'bg-surface px-4 py-4 text-center font-bold transition-colors duration-500 md:sticky md:top-[92px] md:z-10 last:md:rounded-tr-card',
                    plan.id === activePlanId && 'text-accent',
                  )}
                >
                  {plan.name}
                  {plan.id === activePlanId && <span className="mx-auto mt-1 block h-0.5 w-8 rounded-full bg-accent" aria-hidden="true" />}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {featureMatrix.map((group, gi) => (
              <Fragment key={gi}>
                <tr className="bg-surface-2/60">
                  <th scope="colgroup" colSpan={plans.length + 1} className="px-5 py-2.5 text-xs font-semibold text-muted">
                    {group.group}
                  </th>
                </tr>
                {group.rows.map((row, ri) => (
                  <tr key={ri} className="border-t border-border">
                    <th scope="row" className="px-5 py-3.5 text-sm font-medium">
                      {row.label}
                    </th>
                    {row.values.map((value, i) => (
                      <td
                        key={plans[i].id}
                        className={cn('px-4 py-3.5 text-center transition-colors duration-500', plans[i].id === activePlanId && 'bg-[color-mix(in_srgb,var(--accent)_9%,transparent)]')}
                      >
                        <Cell value={value} text={text} />
                      </td>
                    ))}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}
