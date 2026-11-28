import { useEffect, useState } from 'react'
import { Cookie } from 'lucide-react'
import Button from '@/components/ui/Button'
import SmartLink from '@/components/ui/SmartLink'
import { loadAnalytics } from '@/lib/analytics'
import { OPEN_SETTINGS_EVENT, getConsent, privacySignal, setConsent } from '@/lib/consent'

function Toggle({ id, label, description, checked, onChange, disabled }) {
  return (
    <label htmlFor={id} className="flex items-start justify-between gap-4 rounded-lg border border-border p-3">
      <span>
        <span className="block text-sm font-semibold">{label}</span>
        <span className="block text-xs text-muted">{description}</span>
      </span>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="mt-1 size-4 shrink-0 accent-[var(--accent)]"
      />
    </label>
  )
}

/**
 * Consent banner. Floats over the page (no layout shift), appears only when no
 * choice is stored, and loads analytics only after consent.
 */
export default function CookieBanner() {
  const [open, setOpen] = useState(false)
  const [custom, setCustom] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)

  useEffect(() => {
    const stored = getConsent()
    if (stored) loadAnalytics(stored)
    else if (privacySignal()) setConsent({ analytics: false, marketing: false })
    else setOpen(true)

    const reopen = () => {
      const current = getConsent()
      setAnalytics(Boolean(current?.analytics))
      setMarketing(Boolean(current?.marketing))
      setCustom(true)
      setOpen(true)
    }
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen)
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, reopen)
  }, [])

  const save = (choice) => {
    loadAnalytics(setConsent(choice))
    setOpen(false)
    setCustom(false)
  }

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      className="no-print menu-in fixed inset-x-3 bottom-3 z-50 max-w-md rounded-[16px] border border-border bg-surface p-5 shadow-pop sm:inset-x-auto sm:left-5 sm:bottom-5"
      style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="flex items-center gap-2">
        <Cookie aria-hidden="true" className="size-5 text-accent" />
        <h2 id="cookie-title" className="font-bold">
          Cookies on 247Meetings
        </h2>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        We use necessary cookies to run the site. With your permission we also use analytics to improve it. See our{' '}
        <SmartLink href="/cookies" className="font-semibold text-accent underline">
          cookie policy
        </SmartLink>
        .
      </p>

      {custom && (
        <div className="mt-4 space-y-2">
          <Toggle id="consent-necessary" label="Necessary" description="Required for the site to work." checked disabled />
          <Toggle id="consent-analytics" label="Analytics" description="Helps us understand how the site is used." checked={analytics} onChange={setAnalytics} />
          <Toggle id="consent-marketing" label="Marketing" description="Measures our campaigns." checked={marketing} onChange={setMarketing} />
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {custom ? (
          <Button size="sm" onClick={() => save({ analytics, marketing })}>
            Save choices
          </Button>
        ) : (
          <>
            <Button size="sm" onClick={() => save({ analytics: true, marketing: true })}>
              Accept all
            </Button>
            <Button size="sm" variant="secondary" onClick={() => save({ analytics: false, marketing: false })}>
              Reject non-essential
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setCustom(true)}>
              Customise
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
