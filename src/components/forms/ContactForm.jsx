import { Link, useNavigate } from 'react-router-dom'
import { Send } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Field, Honeypot } from '@/components/ui/Field'
import { HONEYPOT_FIELD } from '@/lib/forms'
import { useFormState } from '@/hooks/useFormState'
import { useI18n } from '@/hooks/useI18n'
import { contactPage } from '@/content/pages/contact'

/** Submitted topic values stay English, whatever the page language. */
const TOPICS = contactPage.form.topics

export default function ContactForm({ text = contactPage.form }) {
  const navigate = useNavigate()
  const { href } = useI18n()
  const { errors, status, formProps } = useFormState('contact', {
    onSuccess: () => navigate(href('/thank-you'), { state: { form: 'contact' } }),
  })

  return (
    <form {...formProps} className="relative grid gap-5 sm:grid-cols-2">
      <Field label={text.name} name="name" required autoComplete="name" error={errors.name} />
      <Field label={text.email} name="email" type="email" required autoComplete="email" error={errors.email} />
      <Field className="sm:col-span-2" label={text.topic} name="topic" as="select" options={TOPICS.map((value, i) => ({ value, label: text.topics[i] }))} required error={errors.topic} />
      <Field
        className="sm:col-span-2"
        label={text.message}
        name="message"
        as="textarea"
        rows={5}
        required
        minLength={10}
        error={errors.message}
      />
      <Honeypot name={HONEYPOT_FIELD} />

      <div className="sm:col-span-2">
        <p className="mb-4 text-sm text-muted">
          {text.privacyNote}{' '}
          <Link to={href('/privacy')} className="font-medium text-accent underline underline-offset-2">
            {text.privacy}
          </Link>
          .
        </p>
        <Button type="submit" size="lg" icon={Send} disabled={status === 'submitting'} className="w-full sm:w-auto">
          {status === 'submitting' ? text.sending : text.submit}
        </Button>
        {status === 'error' && (
          <p role="alert" className="mt-3 text-sm font-medium text-danger-text">
            {text.error}
          </p>
        )}
      </div>
    </form>
  )
}
