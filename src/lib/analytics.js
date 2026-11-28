/**
 * Analytics (WEBSITE_SPEC.md §4, §16). Loads GA4 only after analytics consent and
 * only when VITE_GA_ID is set. Events: cta_click, form_submit, tool_use.
 */
const GA_ID = import.meta.env.VITE_GA_ID
let loaded = false

export function loadAnalytics(consent) {
  if (loaded || !GA_ID || !consent?.analytics || typeof window === 'undefined') return
  loaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, { anonymize_ip: true })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
  document.head.appendChild(script)
}

/** Sends an event if analytics has loaded; otherwise does nothing. */
export function trackEvent(name, params = {}) {
  if (loaded && typeof window.gtag === 'function') window.gtag('event', name, params)
}
