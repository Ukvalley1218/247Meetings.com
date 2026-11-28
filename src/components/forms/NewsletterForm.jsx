import { useId, useState } from 'react'
import { ArrowRight, CircleCheck } from 'lucide-react'
import { Honeypot } from '@/components/ui/Field'
import { HONEYPOT_FIELD, collectErrors, formToObject, submitForm } from '@/lib/forms'
import { cn } from '@/lib/cn'
import { useI18n } from '@/hooks/useI18n'

export default function NewsletterForm({ className }) {
  const id = useId()
  const [status, setStatus] = useState('idle') // idle | submitting | done | error
  const [error, setError] = useState('')
  const { t } = useI18n()

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const errors = collectErrors(form, {
      required: t('form.required', 'This field is required.'),
      checkbox: t('form.checkbox', 'Please tick this box to continue.'),
      email: t('form.email', 'Enter a valid email address.'),
      tooShort: t('form.tooShort', 'Use at least {n} characters.'),
    })
    if (errors.email) {
      setError(errors.email)
      form.elements.namedItem('email').focus()
      return
    }
    setError('')
    setStatus('submitting')
    const result = await submitForm('newsletter', formToObject(form))
    setStatus(result.ok ? 'done' : 'error')
  }

  if (status === 'done') {
    return (
      <p role="status" className={cn('flex items-center gap-2 text-sm text-ok-text', className)}>
        <CircleCheck aria-hidden="true" className="size-4" />
        {t('newsletter.done', 'Thanks! Check your inbox to confirm your subscription.')}
      </p>
    )
  }

  return (
    <form noValidate onSubmit={handleSubmit} className={cn('relative', className)}>
      <label htmlFor={id} className="sr-only">
        {t('newsletter.label', 'Work email')}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={() => error && setError('')}
          className="h-11 min-w-0 flex-1 rounded-full border border-border-strong bg-bg px-4 text-[15px] placeholder:text-faint focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/20"
        />
        <button
          type="submit"
          disabled={status === 'submitting'}
          aria-label={t('newsletter.subscribe', 'Subscribe')}
          className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-on-accent transition-colors hover:bg-accent-2 disabled:opacity-60"
        >
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </div>
      <Honeypot name={HONEYPOT_FIELD} />
      {(error || status === 'error') && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-xs font-medium text-danger-text">
          {error || t('newsletter.error', 'Something went wrong. Please try again.')}
        </p>
      )}
    </form>
  )
}
