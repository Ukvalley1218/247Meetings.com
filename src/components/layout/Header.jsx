import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu } from 'lucide-react'
import Button from '@/components/ui/Button'
import Logo from '@/components/ui/Logo'
import { site } from '@/content/site'
import { useScrolled } from '@/hooks/useScrolled'
import { cn } from '@/lib/cn'
import Container from './Container'
import DesktopNav from './DesktopNav'
import MobileNav from './MobileNav'
import { useI18n } from '@/hooks/useI18n'
import LanguagePicker from './LanguagePicker'
import ThemeToggle from './ThemeToggle'

/**
 * Sticky header that shrinks on scroll. Height and bottom margin change by the
 * same amount, so content below never shifts (no layout shift / CLS).
 */
export default function Header() {
  const { t, href } = useI18n()
  const scrolled = useScrolled(16)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <header className="sticky top-0 z-40 h-[76px] pt-3">
      <Container>
        <div
          className={cn(
            'flex h-[60px] items-center gap-6 rounded-[20px] border pl-4 pr-2.5 transition-[background-color,border-color,box-shadow] duration-500 ease-[var(--ease)]',
            scrolled ? 'glass' : 'border-transparent bg-transparent',
          )}
        >
        <Link to={href('/')} aria-label="247Meetings home" className="shrink-0 rounded-lg">
          <Logo />
        </Link>

        <DesktopNav />

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle variant="icon" />
          <LanguagePicker />
          <a
            href={site.signInUrl}
            className="hidden h-9 items-center rounded-full px-3 text-[15px] font-medium text-muted transition-colors hover:text-fg md:inline-flex lg:hidden xl:inline-flex"
          >
            {t('header.signIn', 'Sign in')}
          </a>
          {/* Wrapper does the hiding: Button's own inline-flex would override a `hidden` class on it. */}
          <span className="hidden md:inline-flex">
            <Button href={site.demoPath} size="sm">
              {t('cta.bookDemo', 'Book a demo')}
            </Button>
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="grid size-10 place-items-center rounded-full text-fg hover:bg-surface-2 lg:hidden"
          >
            <Menu aria-hidden="true" className="size-5" />
          </button>
        </div>
        </div>
      </Container>

      <MobileNav open={menuOpen} onClose={closeMenu} />
    </header>
  )
}
