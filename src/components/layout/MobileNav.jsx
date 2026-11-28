import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown, X } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Logo from '@/components/ui/Logo'
import SmartLink from '@/components/ui/SmartLink'
import { mainNav } from '@/content/nav'
import { site } from '@/content/site'
import { useNavText } from '@/content/i18n/nav'

const FOCUSABLE = 'a[href], button:not([disabled]), summary, input, select, textarea'

/** Slide-in drawer for screens below 1024px. Traps focus and locks page scroll while open. */
export default function MobileNav({ open, onClose }) {
  const tr = useNavText()
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const panel = panelRef.current
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusables = () => [...panel.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null)
    focusables()[0]?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const items = focusables()
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  const linkClass =
    'flex items-center gap-2 rounded-lg px-3 py-2 text-[15px] text-fg transition-colors hover:bg-surface-2'

  return createPortal(
    <div className="fixed inset-0 z-50 lg:hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-black/45" onClick={onClose} />
      <div
        ref={panelRef}
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="drawer-in absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-surface shadow-pop"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-4">
          <SmartLink href="/" onClick={onClose} aria-label="247Meetings home">
            <Logo />
          </SmartLink>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid size-10 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-fg"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-2 py-3">
          {mainNav.map((item) =>
            item.menu ? (
              <details key={item.label} className="group border-b border-border last:border-b-0">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-3 text-base font-semibold [&::-webkit-details-marker]:hidden">
                  {tr(item.label)}
                  <ChevronDown
                    aria-hidden="true"
                    className="size-5 text-muted transition-transform group-open:rotate-180"
                  />
                </summary>
                <div className="space-y-4 pb-4">
                  {item.menu.columns.map((column) => (
                    <div key={column.title}>
                      <p className="px-3 pb-1 text-xs font-semibold text-faint">
                        {tr(column.title)}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2">
                        {column.links.map((link) => (
                          <li key={link.href}>
                            <SmartLink href={link.href} onClick={onClose} className={linkClass}>
                              {tr(link.label)}
                              {link.badge && <Badge tone="accent">{tr(link.badge)}</Badge>}
                            </SmartLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  {item.menu.footer?.map((link) => (
                    <SmartLink
                      key={link.href}
                      href={link.href}
                      onClick={onClose}
                      className="block px-3 text-sm font-semibold text-accent"
                    >
                      {tr(link.label)} →
                    </SmartLink>
                  ))}
                </div>
              </details>
            ) : (
              <SmartLink
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="block rounded-lg border-b border-border px-3 py-3 text-base font-semibold last:border-b-0"
              >
                {tr(item.label)}
              </SmartLink>
            ),
          )}
        </nav>

        <div className="grid shrink-0 gap-2 border-t border-border p-4">
          <Button href={site.demoPath} onClick={onClose} className="w-full">
            Book a demo
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button href={site.startFreeUrl} variant="secondary" className="w-full">
              Start free
            </Button>
            <Button href={site.signInUrl} variant="ghost" className="w-full">
              Sign in
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
