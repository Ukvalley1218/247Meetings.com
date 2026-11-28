import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { currentTheme, setTheme } from '@/lib/theme'
import { useI18n } from '@/hooks/useI18n'

/** Light / dark switch. Pre-rendered as light; the real theme is read after mount. */
export default function ThemeToggle({ className = '' }) {
  const { t } = useI18n()
  const [theme, setCurrent] = useState('light')

  useEffect(() => {
    setCurrent(currentTheme())
  }, [])

  const next = theme === 'dark' ? 'light' : 'dark'
  const label = next === 'dark' ? t('theme.dark', 'Dark mode') : t('theme.light', 'Light mode')
  const Icon = theme === 'dark' ? Sun : Moon

  return (
    <button
      type="button"
      onClick={() => {
        setTheme(next)
        setCurrent(next)
      }}
      aria-label={`Switch to ${label.toLowerCase()}`}
      className={`inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-fg ${className}`}
    >
      <Icon aria-hidden="true" className="size-4" />
      {label}
    </button>
  )
}
