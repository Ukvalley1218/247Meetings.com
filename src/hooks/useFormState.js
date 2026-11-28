import { useState } from 'react'
import { DEFAULT_MESSAGES, collectErrors, formToObject, submitForm } from '@/lib/forms'
import { useI18n } from '@/hooks/useI18n'

/**
 * Shared submit/validation logic for the larger forms.
 * Returns field errors, a status, and handlers to spread on <form>.
 */
export function useFormState(formName, { onSuccess } = {}) {
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | error
  const { t } = useI18n()
  const messages = {
    required: t('form.required', DEFAULT_MESSAGES.required),
    checkbox: t('form.checkbox', DEFAULT_MESSAGES.checkbox),
    email: t('form.email', DEFAULT_MESSAGES.email),
    tooShort: t('form.tooShort', DEFAULT_MESSAGES.tooShort),
  }

  async function onSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const found = collectErrors(form, messages)
    setErrors(found)

    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      form.elements.namedItem(firstInvalid)?.focus()
      return
    }

    setStatus('submitting')
    const result = await submitForm(formName, formToObject(form))
    if (result.ok) {
      setStatus('idle')
      onSuccess?.()
    } else {
      setStatus('error')
    }
  }

  // Clear a field's error as soon as the user edits it.
  function onChange(event) {
    const { name } = event.target
    if (!errors[name]) return
    setErrors((prev) => {
      const next = { ...prev }
      delete next[name]
      return next
    })
  }

  return { errors, status, formProps: { noValidate: true, onSubmit, onChange } }
}
