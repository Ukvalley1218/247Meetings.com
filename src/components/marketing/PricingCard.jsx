import { Check } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import { cn } from '@/lib/cn'

const defaultLabels = {
  recommended: 'Recommended',
  perMonth: '/ month',
  custom: 'Custom',
  billedYearly: ', billed yearly',
  fitsOne: 'Fits your {count} mailbox',
  fitsMany: 'Fits your {count} mailboxes',
  perMailbox: '≈ ${price} per mailbox / month',
}

/**
 * `billing`: 'monthly' | 'annual'. `maxFeatures` trims the list for teasers.
 * `labels` overrides the card's own words ({ recommended, perMonth, custom }) for translations.
 */
export default function PricingCard({ plan, billing = 'monthly', maxFeatures, labels: labelsProp, match }) {
  const labels = { ...defaultLabels, ...labelsProp }
  // `match`: the visitor's mailbox count when this plan is the one that fits it (pricing slider)
  const matched = match != null
  const price = plan.price?.[billing]
  const features = maxFeatures ? plan.features.slice(0, maxFeatures) : plan.features

  return (
    <Card
      className={cn(
        'relative flex h-full flex-col p-6 transition-[translate,box-shadow,border-color] duration-500 ease-[var(--ease)]',
        plan.featured && !matched && 'border-accent-line',
        matched && '-translate-y-2 border-accent ring-2 ring-accent shadow-[0_24px_60px_-20px_var(--accent)]',
      )}
      data-placeholder={plan.placeholder || undefined}
    >
      {matched ? (
        <span className="absolute -top-3 left-6 inline-flex items-center rounded-full bg-accent px-3 py-0.5 text-xs font-bold text-on-accent shadow-[0_0_20px_-4px_var(--accent)]">
          {(match === 1 ? labels.fitsOne : labels.fitsMany).replace('{count}', match >= 16 ? '16+' : String(match))}
        </span>
      ) : (
        plan.featured && (
          <Badge tone="accent" className="absolute -top-3 left-6 bg-surface">
            {labels.recommended}
          </Badge>
        )
      )}
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg font-bold">{plan.name}</h3>
        {plan.placeholder && <PlaceholderTag />}
      </div>
      <p className="mt-1 text-sm text-muted">{plan.pitch}</p>

      <p className="mt-6 flex flex-wrap items-baseline gap-x-1">
        {price != null ? (
          <>
            <span className="text-4xl font-semibold tracking-[-0.045em]">${price}</span>
            <span className="text-sm text-muted">{labels.perMonth}{billing === 'annual' && labels.billedYearly}</span>
          </>
        ) : (
          <span className="text-4xl font-semibold tracking-[-0.045em]">{labels.custom}</span>
        )}
      </p>
      {matched && price != null && match > 1 && (
        <p className="mt-1 text-sm font-medium text-accent tabular-nums">
          {labels.perMailbox.replace('{price}', String(Math.round(price / match)))}
        </p>
      )}

      <Button
        href={plan.cta.href}
        variant={plan.featured ? 'primary' : 'secondary'}
        className="mt-6 w-full"
      >
        {plan.cta.label}
      </Button>

      <ul className="mt-6 space-y-3 text-sm">
        {features.map((feature, i) => (
          <li key={i} className="flex gap-2.5">
            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
