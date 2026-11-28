import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleCheck, Send } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Field, Honeypot } from '@/components/ui/Field'
import { useFormState } from '@/hooks/useFormState'
import { HONEYPOT_FIELD } from '@/lib/forms'

const PARTNER_TYPES = ['Agency partner', 'Referral partner', 'Technology partner', 'Not sure yet']

/** Partner program application (P094). */
export default function PartnerForm() {
  const [done, setDone] = useState(false)
  const { errors, status, formProps } = useFormState('partner', { onSuccess: () => setDone(true) })

  if (done) {
    return (
      <p role="status" className="flex items-start gap-3 rounded-card border border-ok bg-ok-soft p-5 text-ok-text">
        <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
        Thanks for applying. Our partnerships team will email you to set up an intro call.
      </p>
    )
  }

  return (
    <form {...formProps} className="relative grid gap-5 sm:grid-cols-2">
      <Field label="Full name" name="name" required autoComplete="name" error={errors.name} />
      <Field label="Work email" name="email" type="email" required autoComplete="email" error={errors.email} />
      <Field label="Company" name="company" required autoComplete="organization" error={errors.company} />
      <Field label="Partner type" name="partnerType" as="select" options={PARTNER_TYPES} required error={errors.partnerType} />
      <Field
        className="sm:col-span-2"
        label="Tell us about your clients"
        name="message"
        as="textarea"
        rows={4}
        placeholder="Who do you work with, and how could Nova help them?"
        error={errors.message}
      />
      <Honeypot name={HONEYPOT_FIELD} />
      <div className="sm:col-span-2">
        <p className="mb-4 text-sm text-muted">
          We use your details only to review your application. See our{' '}
          <Link to="/privacy" className="font-medium text-accent underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>
        <Button type="submit" size="lg" icon={Send} disabled={status === 'submitting'} className="w-full sm:w-auto">
          {status === 'submitting' ? 'Sending…' : 'Apply to partner'}
        </Button>
        {status === 'error' && (
          <p role="alert" className="mt-3 text-sm font-medium text-danger-text">
            We couldn&apos;t send your application. Please try again.
          </p>
        )}
      </div>
    </form>
  )
}
