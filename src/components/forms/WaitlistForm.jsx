import { useState } from 'react'
import { CircleCheck, Send } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Field, Honeypot } from '@/components/ui/Field'
import { useFormState } from '@/hooks/useFormState'
import { HONEYPOT_FIELD } from '@/lib/forms'
import { useI18n } from '@/hooks/useI18n'

const AI_CLIENTS = ['Claude', 'ChatGPT', 'Cursor', 'Custom agent', 'Other']
const AI_CLIENT_KEYS = { 'Custom agent': 'waitlist.customAgent', Other: 'waitlist.other' }

/** MCP early-access waitlist (WEBSITE_SPEC.md §11): email, AI client, company. */
export default function WaitlistForm() {
  const [done, setDone] = useState(false)
  const { t } = useI18n()
  const { errors, status, formProps } = useFormState('mcp-waitlist', { onSuccess: () => setDone(true) })

  if (done) {
    return (
      <p role="status" className="flex items-start gap-3 rounded-card border border-ok bg-ok-soft p-5 text-ok-text">
        <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
        {t('waitlist.done', 'You are on the list. We will email you when the MCP server opens for early access.')}
      </p>
    )
  }

  return (
    <form {...formProps} className="relative grid gap-5 sm:grid-cols-2">
      <Field label={t('newsletter.label', 'Work email')} name="email" type="email" required autoComplete="email" error={errors.email} />
      <Field label={t('waitlist.company', 'Company')} name="company" autoComplete="organization" error={errors.company} />
      <Field
        className="sm:col-span-2"
        label={t('waitlist.aiClient', 'Which AI assistant do you use?')}
        name="aiClient"
        as="select"
        options={AI_CLIENTS.map((value) => ({ value, label: AI_CLIENT_KEYS[value] ? t(AI_CLIENT_KEYS[value], value) : value }))}
        required
        error={errors.aiClient}
      />
      <Honeypot name={HONEYPOT_FIELD} />
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" icon={Send} disabled={status === 'submitting'} className="w-full sm:w-auto">
          {status === 'submitting' ? t('waitlist.joining', 'Joining…') : t('waitlist.join', 'Join the waitlist')}
        </Button>
        {status === 'error' && (
          <p role="alert" className="mt-3 text-sm font-medium text-danger-text">
            {t('waitlist.error', 'We couldn’t add you just now. Please try again.')}
          </p>
        )}
      </div>
    </form>
  )
}
