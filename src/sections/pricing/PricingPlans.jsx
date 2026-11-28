import { CalendarCheck, Mail, Reply, ShieldCheck } from 'lucide-react'
import Container from '@/components/layout/Container'
import PricingCard from '@/components/marketing/PricingCard'
import * as pricingContent from '@/content/pricing'
import { useContent } from '@/content/i18n/registry'
import { cn } from '@/lib/cn'
import { MAX_MAILBOXES, planForMailboxes } from './planMatch'

/** The full loop is in every plan, shown with the site's pipeline stage colours. */
const included = [
  { icon: Mail, color: 'var(--stage-email)' },
  { icon: Reply, color: 'var(--stage-reply)' },
  { icon: CalendarCheck, color: 'var(--stage-meet)' },
  { icon: ShieldCheck, color: 'var(--stage-lead)' },
]

/**
 * Pricing control panel + plan cards. The visitor sets their sending mailboxes; the plan that
 * fits lifts and glows, with its cost per mailbox. State lives in PricingPage so the
 * comparison table can highlight the same plan.
 */
export default function PricingPlans({ billing, onBillingChange, mailboxes, onMailboxesChange }) {
  const { plans, pricingIntro, pricingPage: text } = useContent('pricing', pricingContent)
  const billingOptions = [
    { value: 'monthly', label: text.billing.monthly },
    { value: 'annual', label: text.billing.annual },
  ]
  const match = plans.find((p) => p.id === planForMailboxes(mailboxes).id)
  const label = mailboxes >= MAX_MAILBOXES ? '16+' : String(mailboxes)

  return (
    <section aria-labelledby="plans-heading" className="py-10 lg:py-16">
      <Container>
        <h2 id="plans-heading" className="sr-only">
          {text.plansHeading}
        </h2>

        {/* Control panel */}
        <div className="glass mx-auto grid max-w-4xl gap-6 rounded-[24px] p-5 sm:p-7 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor="mailbox-slider" className="text-sm font-semibold text-fg">
                {text.slider.question}
              </label>
              <output htmlFor="mailbox-slider" aria-live="polite" className="font-display text-3xl font-semibold text-accent tabular-nums">
                {label}
              </output>
            </div>
            <input
              id="mailbox-slider"
              type="range"
              min={1}
              max={MAX_MAILBOXES}
              step={1}
              value={mailboxes}
              onChange={(e) => onMailboxesChange(Number(e.target.value))}
              aria-valuetext={(mailboxes === 1 ? text.slider.ariaOne : text.slider.ariaMany).replace('{count}', label).replace('{plan}', match.name)}
              className="mt-4 h-2 w-full cursor-pointer accent-[var(--accent)]"
            />
            <div aria-hidden="true" className="mt-2 flex justify-between text-xs text-faint tabular-nums">
              <span>1</span>
              <span>5</span>
              <span>10</span>
              <span>15</span>
              <span>16+</span>
            </div>
            <p className="mt-3 text-sm text-muted">
              {text.slider.bestFit} <span className="font-semibold text-fg">{match.name}</span>
              {match.price == null ? text.slider.customSuffix : ''}.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-center">
            <div role="group" aria-label={text.billing.label} className="inline-flex rounded-full border border-border bg-surface p-1">
              {billingOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={billing === option.value}
                  onClick={() => onBillingChange(option.value)}
                  className={cn(
                    'h-9 rounded-full px-5 text-sm font-semibold transition-colors',
                    billing === option.value ? 'bg-accent text-on-accent' : 'text-muted hover:text-fg',
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted">{pricingIntro.annualNote}</p>
          </div>
        </div>

        {/* Plan cards */}
        <ul className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => (
            <li key={plan.id}>
              <PricingCard plan={plan} billing={billing} labels={text.card} match={plan.id === match.id ? mailboxes : undefined} />
            </li>
          ))}
        </ul>

        {/* Included in every plan */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <p className="text-sm font-semibold text-muted">{text.includedTitle}</p>
          <ul className="flex flex-wrap justify-center gap-2.5">
            {included.map((item, i) => (
              <li key={item.color} className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm">
                <item.icon aria-hidden="true" className="size-4" style={{ color: item.color }} />
                {text.included[i]}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
