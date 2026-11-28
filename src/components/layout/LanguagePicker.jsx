import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Check, Globe } from 'lucide-react'
import { useI18n } from '@/hooks/useI18n'
import { cn } from '@/lib/cn'
import { LOCALES, localizedPath, stripLocale } from '@/lib/i18n'

/**
 * Header language picker. Each option is a real link to the same page in that language
 * (or to that language's home when the page is not translated yet), so search engines can
 * follow it too. The choice is remembered for the next visit.
 */
export default function LanguagePicker({ className }) {
  const { locale, t } = useI18n()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const menuId = useId()
  const englishPath = stripLocale(pathname)
  const current = LOCALES.find((l) => l.code === locale)

  useEffect(() => {
    if (!open) return
    const onDown = (e) => !ref.current?.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const target = (code) => {
    const path = localizedPath(englishPath, code)
    return path.startsWith(`/${code}`) || code === 'en' ? path : localizedPath('/', code)
  }

  return (
    <div ref={ref} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${t('lang.label', 'Language')}: ${current.label}`}
        className="inline-flex h-9 items-center gap-1.5 rounded-full px-2 text-[15px] font-medium text-muted transition-colors hover:text-fg"
      >
        <Globe aria-hidden="true" className="size-4" />
        <span className="hidden uppercase sm:inline">{locale}</span>
      </button>
      {open && (
        <ul id={menuId} className="menu-in glass absolute right-0 top-full z-50 mt-2 w-44 rounded-2xl p-1.5">
          {LOCALES.map((l) => (
            <li key={l.code}>
              <Link
                to={target(l.code)}
                hrefLang={l.hreflang}
                lang={l.hreflang}
                onClick={() => {
                  setOpen(false)
                  try {
                    localStorage.setItem('lang', l.code)
                  } catch {
                    // Storage blocked: the choice applies to this visit only.
                  }
                }}
                aria-current={l.code === locale ? 'true' : undefined}
                className={cn(
                  'flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors hover:bg-surface-2',
                  l.code === locale ? 'font-semibold text-fg' : 'text-muted',
                )}
              >
                {l.label}
                {l.code === locale && <Check aria-hidden="true" className="size-4 text-accent" />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
