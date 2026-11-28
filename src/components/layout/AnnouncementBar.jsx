import { useEffect, useLayoutEffect, useState } from 'react'
import { ArrowRight, X } from 'lucide-react'
import SmartLink from '@/components/ui/SmartLink'
import { announcement } from '@/content/site'
import { useI18n } from '@/hooks/useI18n'

const storageKey = (id) => `announcement-dismissed:${id}`

function isDismissed(id) {
  try {
    return localStorage.getItem(storageKey(id)) === '1'
  } catch {
    return false
  }
}

// useLayoutEffect hides a dismissed bar before paint; useEffect on the server avoids warnings.
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export default function AnnouncementBar() {
  const { t } = useI18n()
  const [visible, setVisible] = useState(Boolean(announcement))

  useIsomorphicLayoutEffect(() => {
    if (announcement && isDismissed(announcement.id)) setVisible(false)
  }, [])

  if (!visible) return null

  const dismiss = () => {
    setVisible(false)
    try {
      localStorage.setItem(storageKey(announcement.id), '1')
    } catch {
      // Storage unavailable: hide for this visit only.
    }
  }

  return (
    <div className="no-print relative border-b border-accent-line bg-accent-soft text-fg">
      <div className="mx-auto flex max-w-[1248px] items-center justify-center gap-x-3 px-12 py-2.5 text-center text-sm">
        <p>
          <span className="font-medium">{t('announce.text', announcement.text)}</span>{' '}
          <SmartLink
            href={announcement.cta.href}
            className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 hover:no-underline"
          >
            {t('announce.cta', announcement.cta.label)}
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </SmartLink>
        </p>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss announcement"
        className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full opacity-80 hover:opacity-100 md:right-4"
      >
        <X aria-hidden="true" className="size-4" />
      </button>
    </div>
  )
}
