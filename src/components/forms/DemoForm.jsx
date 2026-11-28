import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Checkbox, Field, Honeypot } from '@/components/ui/Field'
import { HONEYPOT_FIELD, isFreeMail } from '@/lib/forms'
import { useFormState } from '@/hooks/useFormState'
import { useI18n } from '@/hooks/useI18n'
import { demoPage } from '@/content/pages/demo'

const COMPANY_SIZES = ['1–10', '11–50', '51–200', '201–1,000', '1,000+']

export default function DemoForm({ text = demoPage.form }) {
  const navigate = useNavigate()
  const { href } = useI18n()
  const [freeMail, setFreeMail] = useState(false)
  const { errors, status, formProps } = useFormState('demo', {
    onSuccess: () => navigate(href('/thank-you'), { state: { form: 'demo' } }),
  })

  return (
    <form {...formProps} className="relative grid gap-5 sm:grid-cols-2">
      <Field label={text.name} name="name" required autoComplete="name" error={errors.name} />
      <Field
        label={text.email}
        name="email"
        type="email"
        required
        autoComplete="email"
        error={errors.email}
        warning={freeMail ? text.emailWarning : undefined}
        onBlur={(e) => setFreeMail(isFreeMail(e.target.value))}
      />
      <Field label={text.company} name="company" required autoComplete="organization" error={errors.company} />
      <Field label={text.companySize} name="companySize" as="select" options={COMPANY_SIZES} required error={errors.companySize} />
      <Field
        className="sm:col-span-2"
        label={text.offer}
        name="offer"
        as="textarea"
        rows={3}
        placeholder={text.offerPlaceholder}
        error={errors.offer}
      />
      <Checkbox name="consent" required error={errors.consent} className="sm:col-span-2">
        {text.consent}{' '}
        <Link to={href('/privacy')} className="font-medium text-accent underline underline-offset-2">
          {text.privacy}
        </Link>
        .
      </Checkbox>
      <Honeypot name={HONEYPOT_FIELD} />

      <div className="sm:col-span-2">
        <Button type="submit" size="lg" icon={ArrowRight} disabled={status === 'submitting'} className="w-full sm:w-auto">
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
