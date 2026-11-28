/**
 * Cookie consent (WEBSITE_SPEC.md §5.1, §13): necessary / analytics / marketing.
 * Stored in localStorage. GPC and DNT signals count as an opt-out.
 */
const KEY = 'cookie-consent'
export const CONSENT_EVENT = 'consentchange'
export const OPEN_SETTINGS_EVENT = 'open-cookie-settings'

export function getConsent() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function setConsent({ analytics, marketing }) {
  const value = { necessary: true, analytics: Boolean(analytics), marketing: Boolean(marketing), at: new Date().toISOString() }
  try {
    localStorage.setItem(KEY, JSON.stringify(value))
  } catch {
    // Storage blocked: consent applies to this visit only.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }))
  return value
}

/** True when the browser sends Global Privacy Control or Do Not Track. */
export function privacySignal() {
  return navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1'
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))
}
