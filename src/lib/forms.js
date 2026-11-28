/**
 * Form helpers. No public lead-capture endpoint exists yet (WEBSITE_SPEC.md §11),
 * so set VITE_FORM_ENDPOINT once the backend owner confirms one. Until then,
 * submissions are simulated so the UI flow can be tested end to end.
 */

const FREE_MAIL_DOMAINS = [
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'outlook.com',
  'hotmail.com',
  'live.com',
  'icloud.com',
  'aol.com',
  'proton.me',
  'protonmail.com',
  'gmx.com',
  'mail.com',
  'yandex.com',
  'zoho.com',
]

import { trackEvent } from './analytics'

/** Honeypot field name. Real users never see or fill it. */
export const HONEYPOT_FIELD = 'website'

export function isFreeMail(email = '') {
  const domain = email.split('@')[1]?.trim().toLowerCase()
  return Boolean(domain) && FREE_MAIL_DOMAINS.includes(domain)
}

/** English validation messages; pass translated ones to collectErrors. */
export const DEFAULT_MESSAGES = {
  required: 'This field is required.',
  checkbox: 'Please tick this box to continue.',
  email: 'Enter a valid email address.',
  tooShort: 'Use at least {n} characters.',
}

function messageFor(el, m) {
  const v = el.validity
  if (v.valueMissing) return el.type === 'checkbox' ? m.checkbox : m.required
  if (v.typeMismatch && el.type === 'email') return m.email
  if (v.tooShort) return m.tooShort.replace('{n}', el.minLength)
  return el.validationMessage
}

/** Returns { fieldName: message } for every invalid field in the form. */
export function collectErrors(form, messages = DEFAULT_MESSAGES) {
  const errors = {}
  for (const el of form.elements) {
    if (!el.name || !el.willValidate || errors[el.name]) continue
    if (!el.checkValidity()) errors[el.name] = messageFor(el, messages)
  }
  return errors
}

export function formToObject(form) {
  return Object.fromEntries(new FormData(form))
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** POST a form with retries. Resolves { ok: boolean }. */
export async function submitForm(formName, data) {
  // Bots fill the honeypot: pretend it worked and drop it.
  if (data[HONEYPOT_FIELD]) return { ok: true }

  const endpoint = import.meta.env.VITE_FORM_ENDPOINT
  if (!endpoint) {
    await wait(500)
    trackEvent('form_submit', { form: formName, simulated: true })
    return { ok: true, simulated: true }
  }

  const payload = { form: formName, ...data, submittedAt: new Date().toISOString() }
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        trackEvent('form_submit', { form: formName })
        return { ok: true }
      }
    } catch {
      // network error: retry below
    }
    if (attempt < 3) await wait(600 * attempt)
  }
  return { ok: false }
}
